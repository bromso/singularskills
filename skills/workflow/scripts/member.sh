#!/bin/sh
# The conductor's way to a member skill, which Claude may not be allowed to start or read itself.
#
# Usage: member.sh <skill>                         print the skill's SKILL.md
#        member.sh <skill> <file>                  print a file bundled with it (references/guide.md)
#        member.sh <skill> gate <project> [root]   run its gate; exits as gate.sh does
#        member.sh <skill> note <item>             run its items.sh, for a member that writes one
#        member.sh <skill> missing <project> [root]  file per item; exits as items.sh does
#
# <skill> is `workflow` or a member of a bundled workflow, installed next to this skill. Exits 2
# with a message for anything else. SKILL.md lets this script run without a question, and some
# installers put the user's own skills in the same folder: so it prints and gates members only,
# never runs a stranger's script, and writes nothing.
set -u
unset CDPATH

die() {
	echo "member.sh: $1" >&2
	exit 2
}

name=${1:-}
case $name in
'' | -* | *[!a-z0-9-]*) die "not a skill name: '$name'" ;;
esac
own=$(cd "$(dirname "$0")/.." && pwd) || die "cannot find the workflow skill's folder"

# Whole entries of the `skills:` lists, written inline or as a block; never a title or a folder.
is_member() {
	awk -v n="$1" '
		/^ *skills:/ { on = 1; sub(/^ *skills:/, "") }
		/^ *[a-z]+:/ { on = 0 }
		on { gsub(/[][,"]/, " "); for (i = 1; i <= NF; i++) if ($i == n) found = 1 }
		END { exit !found }
	' "$own"/references/workflows/*.yml
}
[ "$name" = workflow ] || is_member "$name" || die "$name is not a member of any workflow"
dir=$(cd "$own/../$name" 2>/dev/null && pwd) && [ -f "$dir/SKILL.md" ] ||
	die "$name is not installed next to the workflow skill"

file=${2:-SKILL.md}
case $file in
gate)
	# Told apart from a gate that refuses: a name or root cut at a space it was not quoted for.
	[ -n "${3:-}" ] && [ $# -le 4 ] || die "usage: member.sh $name gate <project> [\"root\"]"
	[ -d "${4:-.}" ] || die "not a folder: $4"
	if [ ! -f "$dir/scripts/gate.sh" ]; then
		echo "$name has no gate"
		exit 0
	fi
	sh "$dir/scripts/gate.sh" "$3" "${4:-.}"
	;;
note | missing)
	[ -f "$dir/scripts/items.sh" ] || die "$name has no scripts/items.sh"
	shift
	sh "$dir/scripts/items.sh" "$@"
	;;
/* | *..*) die "not a file of $name: $file" ;;
*)
	[ -f "$dir/$file" ] || die "$name has no file $file"
	cat "$dir/$file"
	;;
esac
