#!/usr/bin/env bash
# Build every deck (or the ones named) and run the teaching-materials-style checker on each.
# Usage: scripts/check-all.sh [deck ...]      (from slides/; deck = file name without .md)
# Env:   CHECKER_REF, CHECKER_SHA256  agent-skills commit and file hash of check_slides.py (pinned below; CI uses the same)
#        CHECKER  path to a local check_slides.py instead (only to try a checker change before pushing it)
#        CHROME   Chrome/Chromium binary (optional)   OUT  output folder (default: ~/.cache/slides-check, private to you)
#        SHOTS    set to 1 to save a screenshot of every slide and click in $OUT/shots-<deck>/
#        JOBS     decks checked at the same time (default: 4; each takes about 600 MB of memory)
#        PORT     first port of the preview servers (default: 4290; one port per job)
#        PY       Python with Playwright (default: uv run --no-project --with playwright python)
# Exit 1 if any deck has problems. Run it after any change to styles/, layouts/ or a shared component:
# a shared change reaches every deck, so every deck is checked, not just the one you were editing.
# Each deck needs ../OUTLINE-<deck>.md, its per-slide animation analysis; the checker compares it with the build.
set -u
cd "$(dirname "$0")/.."
OUT=${OUT:-${XDG_CACHE_HOME:-$HOME/.cache}/slides-check}
mkdir -p "$OUT" && chmod 700 "$OUT"
[ -O "$OUT" ] || { echo "$OUT is not owned by you; refusing to use it"; exit 2; }
# The checker is code this script runs: pinned to a commit and to its sha256, downloaded again on any mismatch.
CHECKER_REF=${CHECKER_REF:-164f448870ba621bf561239da818400da113574c}   # teaching-materials-style 1.22.0
CHECKER_SHA256=${CHECKER_SHA256:-519151338d65111c35477800b922a351b56eb47838d40e924436f48cebfe246f}
if [ -z "${CHECKER:-}" ]; then
  CHECKER=$OUT/check_slides-$CHECKER_REF.py
  if ! echo "$CHECKER_SHA256  $CHECKER" | sha256sum -c --status 2>/dev/null; then
    curl -fsSL "https://raw.githubusercontent.com/seanyeh77/agent-skills/$CHECKER_REF/plugins/teaching-materials-style/skills/slidev-decks/scripts/check_slides.py" -o "$CHECKER" || exit 2
    echo "$CHECKER_SHA256  $CHECKER" | sha256sum -c --status || { echo "check_slides.py does not match the pinned sha256"; rm -f "$CHECKER"; exit 2; }
  fi
fi
decks=("$@")
[ ${#decks[@]} -eq 0 ] && decks=($(node -e 'for (const d of require("./site/slides.json")) console.log(d.path.replace(/\/$/, ""))'))
PORT=${PORT:-4290}; JOBS=${JOBS:-4}; bad=0; PY=${PY:-uv run --no-project --with playwright python}
[[ $JOBS =~ ^[1-9][0-9]*$ ]] || { echo "JOBS must be a number from 1"; exit 2; }
RUN=$(mktemp -d)
# Stop the servers and checks this run started, also when it is interrupted.
trap 'trap - EXIT; kill $(jobs -p) 2>/dev/null; wait; rm -rf "$RUN"; exit $bad' EXIT
trap 'bad=130; exit' INT TERM

# check <deck> <port>: serve one built deck and check it; the exit code goes to $RUN/<deck>.
# Runs in a subshell. pid and child are not local: the EXIT trap still needs them after the function has ended.
check() {
  pid= child=
  trap 'kill $pid $child 2>/dev/null; wait' EXIT
  trap 'exit 130' INT TERM
  # NO_COLOR: with CI set, vite colors its output, and the line looked for below would not match.
  NO_COLOR=1 node node_modules/.bin/vite preview --bypass-lock --outDir "$OUT/$1" --port "$2" --strictPort >"$OUT/$1.serve" 2>&1 &
  pid=$!
  # Wait for this server's own line, not for an answer on the port: another server there would show a wrong deck.
  for _ in {1..150}; do
    grep -q "Local:.*localhost:.*$2" "$OUT/$1.serve" && break
    kill -0 $pid 2>/dev/null || break
    sleep 0.2
  done
  if ! kill -0 $pid 2>/dev/null || ! grep -q "Local:.*localhost:.*$2" "$OUT/$1.serve"; then
    echo "$1: the preview server did not start:"; tail -5 "$OUT/$1.serve"; exit 1
  fi
  $PY "$CHECKER" "http://localhost:$2/" --outline "../OUTLINE-$1.md" ${CHROME:+--chrome "$CHROME"} ${SHOTS:+--shots "$OUT/shots-$1"} >"$OUT/$1.txt" 2>&1 &
  child=$!
  wait $child; local code=$?
  echo "$1: $(tail -1 "$OUT/$1.txt") ($SECONDS s)"
  echo $code >"$RUN/$1"
}

# Builds take a few seconds each and share files, so they run one after another.
built=()
for d in "${decks[@]}"; do
  rm -f "$OUT/$d.txt"
  if npx slidev build "$d.md" --base ./ --out "$OUT/$d" >"$OUT/$d.build" 2>&1; then built+=("$d")
  else echo "$d: build failed (see $OUT/$d.build)"; bad=1; fi
done
# The decks with the most slides first, so that no long one is left running alone at the end.
mapfile -t built < <(for d in "${built[@]}"; do echo "$(grep -cE '^\| *[0-9]+ ' "../OUTLINE-$d.md") $d"; done | sort -rn | cut -d' ' -f2)
declare -A port_of
free=(); for ((i = 0; i < JOBS; i++)); do free+=($((PORT + i))); done
for d in "${built[@]}"; do
  if [ ${#free[@]} -eq 0 ]; then
    wait -n -p done_pid; free+=("${port_of[$done_pid]}")
  fi
  port=${free[0]}; free=("${free[@]:1}")
  (SECONDS=0; check "$d" "$port") & port_of[$!]=$port
done
wait
# A deck without a result counts as a failure.
for d in "${built[@]}"; do
  [ "$(cat "$RUN/$d" 2>/dev/null)" = 0 ] || { echo "$d: failed (see $OUT/$d.txt)"; bad=1; }
done
exit $bad
