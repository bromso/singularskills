#!/bin/sh
# What this skill already knows of a framework, and which frameworks a project still has to assess.
#
# Usage: items.sh note <framework>            print the checked facts, or "no note for <framework>"
#        items.sh missing <project> [root]    compare the project's list with its finished files
#
# `missing` prints one line: "complete" (exit 0), "missing: gdpr, nis2 (started)" (exit 1) or
# "no list" (exit 1). Exits 2 with a message on wrong use or a bad name. The list is the line
# "**Frameworks to assess:** soc2, gdpr" in 00-scope.md; when there are several, all of them count.
# An empty one is complete when "**Not assessed now:** ccpa (reason)" names what was left out.
# Reads only; writes nothing.
set -uf
unset CDPATH

die() {
	echo "items.sh: $1" >&2
	exit 2
}

# A name becomes part of a path, so it holds lower-case letters, digits and hyphens only.
is_name() {
	case $1 in
	'' | -* | *[!a-z0-9-]*) return 1 ;;
	esac
}

# Finished: it has text and, when it opens with frontmatter, also the heading that is written last.
is_finished() {
	awk '
		{ sub(/\r$/, "") }
		!seen && /[^ \t]/ { seen = 1; front = ($0 == "---") }
		/^## Open questions[ \t]*$/ { last = 1 }
		END { exit !(seen && (!front || last)) }
	' "$1"
}

case ${1:-} in
note)
	[ $# -eq 2 ] || die "usage: items.sh note <framework>"
	is_name "$2" || die "not a framework name: $2"
	note=$(cd "$(dirname "$0")/.." && pwd)/references/frameworks/$2.md
	if [ -f "$note" ]; then cat "$note"; else echo "no note for $2"; fi
	;;
missing)
	# Told apart from a project that is not done: a name or root cut at a space it was not quoted for.
	[ $# -ge 2 ] && [ $# -le 3 ] || die "usage: items.sh missing <project> [\"root\"]"
	case $2 in
	'' | -* | . | .. | */* | *\\*) die "not a project name: '$2'" ;;
	esac
	[ -d "${3:-.}" ] || die "not a folder: $3"
	folder=${3:-.}/.singularskills/compliance/$2
	list=
	if [ -f "$folder/00-scope.md" ]; then
		list=$(awk '
			{ gsub(/[\r`]/, "") }
			sub(/^[- \t]*\*\*Not assessed now:\*\*[ \t]*/, "") {
				if (/^[a-z0-9][a-z0-9-]*[ \t]*\(/ && !/^none[ \t]*\(/) out = 1
			}
			sub(/^[- \t]*\*\*Frameworks to assess:\*\*/, "") {
				line = 1
				n = split($0, part, ",")
				for (i = 1; i <= n; i++) {
					gsub(/^[ \t]+|[ \t]+$/, "", part[i])
					if (part[i] == "" || part[i] == "none" || part[i] in had) continue
					had[part[i]]
					names = 1
					print part[i]
				}
			}
			# A name has no space at either end, so this cannot be one.
			END { if (line && !names && out) print " all left out" }
		' "$folder/00-scope.md") || die "cannot read $folder/00-scope.md"
	fi
	if [ -z "$list" ]; then
		echo "no list"
		exit 1
	fi
	if [ "$list" = " all left out" ]; then
		echo "complete"
		exit 0
	fi
	missing=
	IFS='
'
	for name in $list; do
		is_name "$name" || die "not a framework name: $name"
	done
	for name in $list; do
		file=$folder/01-assess/$name.md
		if [ ! -f "$file" ] || ! grep -q '[^[:space:]]' "$file"; then
			missing="$missing, $name"
		elif ! is_finished "$file"; then
			missing="$missing, $name (started)"
		fi
	done
	if [ -z "$missing" ]; then
		echo "complete"
		exit 0
	fi
	echo "missing: ${missing#, }"
	exit 1
	;;
*) die "usage: items.sh note <framework> | missing <project> [\"root\"]" ;;
esac
