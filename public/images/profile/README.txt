DROP YOUR REAL PHOTO HERE
==========================

File expected: rithikka.jpg  (in this same folder)
Full path:     public/images/profile/rithikka.jpg

Steps:
1. Open: https://drive.google.com/file/d/1xSZIJWML1NtBd43g8r20UwtmaE-6hmsD/view
2. Download the image.
3. Rename it to rithikka.jpg and place it in this folder.

The site's <Avatar /> component (src/components/Avatar.jsx) automatically
looks here first. If this file is missing, it falls back to hotlinking your
Google Drive file directly, and if that fails too (Drive sharing settings
sometimes block hotlinking), it shows a clean "RA" monogram instead of a
broken image icon.
