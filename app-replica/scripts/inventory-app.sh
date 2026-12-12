#!/bin/zsh
# Static inventory of a Mac app, without opening it: identity, permissions, URL schemes, resources, fonts, sounds,
# images, feature map from string prefixes (Localizable.strings), languages. Usage: inventory-app.sh /Applications/X.app
# Only a few Info.plist values are printed. For keys whose name contains key, secret, token or anon, only the name is listed.
set -euo pipefail
APP="${1:?path to the .app}"; C="$APP/Contents"; R="$C/Resources"
echo "## Identity and permissions"
plutil -convert json -o - "$C/Info.plist" | python3 -I -c "
import json,sys,re
d=json.load(sys.stdin)
for k in ('CFBundleDisplayName','CFBundleIdentifier','CFBundleShortVersionString','LSMinimumSystemVersion','LSUIElement','LSApplicationCategoryType'):
    if k in d: print(f'{k} = {d[k]}')
for k,v in d.items():
    if k.startswith('NS') and k.endswith('UsageDescription'): print(f'{k} = {v}')
for t in d.get('CFBundleURLTypes',[]): print('URL schemes =',t.get('CFBundleURLSchemes'))
print('keys not printed:',[k for k in d if re.search(r'key|secret|token|anon',k,re.I)])
"
echo; echo "## Frameworks and helpers"; ls "$C/Frameworks" "$C/Helpers" 2>/dev/null | head -30 || true
echo; echo "## Resources (without sounds and languages)"; ls "$R" | grep -v -E '\.(wav|mp3|m4a)$|\.lproj$' | head -120 || true
echo; echo "## Sounds"; ls "$R" | grep -E '\.(wav|mp3|m4a)$' | sed -E 's/-?[0-9]*\.(wav|mp3|m4a)$//' | sort | uniq -c | sort -rn | head -30 || true
echo; echo "## Fonts"; ls "$R" | grep -i -E '\.(ttf|otf)$' || echo "none in Resources (system fonts?)" || true
echo; echo "## Languages"; ls -d "$R"/*.lproj 2>/dev/null | xargs -n1 basename | tr '\n' ' '; echo || true
S="$R/en.lproj/Localizable.strings"; [ -f "$S" ] || S="$R/Base.lproj/Localizable.strings"
if [ -f "$S" ]; then
  echo; echo "## Feature map: strings by prefix (each prefix is a screen or a feature)"
  plutil -convert json -o - "$S" | python3 -I -c "
import json,sys,collections
d=json.load(sys.stdin); c=collections.Counter(k.split('.')[0] for k in d)
print(len(d),'strings;',', '.join(f'{k}:{v}' for k,v in c.most_common(40)))"
fi
if [ -f "$R/Assets.car" ]; then
  echo; echo "## Asset catalogue"
  xcrun assetutil --info "$R/Assets.car" 2>/dev/null | python3 -I -c "
import json,sys
a=json.load(sys.stdin); n=sorted({x.get('Name') for x in a if x.get('Name')}); print(len(n),'names:',', '.join(n[:100]))"
fi
echo; echo "## Local data (data model = persistent features)"
# A leading "Hey" is dropped from the app name before matching the data folder name.
B=$(basename "$APP" .app); ls "$HOME/Library/Application Support" | grep -i "${B#Hey}" | while read -r d; do echo "$d :"; ls "$HOME/Library/Application Support/$d" | head -30; done || true
