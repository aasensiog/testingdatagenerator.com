#!/bin/bash

HOST=albertasensio.es  #This is the FTP servers host or IP address.
USER=alberta             #This is the FTP user that has access to the server.
PASS=$1          #This is the password for the FTP user.

$PASS
if [ ! $PASS ]
then
printf "Falta el password\n"
printf "Fin\n"
exit
fi


ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/ *.html
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/ *.shtml
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/ sitemap.xml
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/ ads.txt

cd templates/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/templates/ *.html

cd ../css/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/css/ *.min.css

cd ../js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/js/ *.min.js

cd ../lib/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/lib/ *.min.js




cd ../dni/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/dni/js/ *.min.js

cd ../../email/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/email/js/ *.min.js

cd ../../iban/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/iban/js/ *.min.js

cd ../../password/js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/password/js/ *.min.js

cd ../../profiles/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/profiles/js/ *.min.js

cd ../../qr/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/qr/js/ *.min.js
cd ../css/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/qr/css/ *min*

cd ../../lorem/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/lorem/js/ *.min.js

cd ../../otrosdc/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/otrosdc/js/ *.min.js

cd ../../crono/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/crono/js/ load_font.js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/crono/js/ *.min.js

cd ../../europeo/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/europeo/js/ *.min.js

cd ../../allin1/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/allin1/js/ *.min.js

printf "Done"
exit