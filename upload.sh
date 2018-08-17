#!/bin/bash

HOST=albertasensio.es  #This is the FTP servers host or IP address.
USER=alberta             #This is the FTP user that has access to the server.
PASS=$1          #This is the password for the FTP user.

# Call 1. Uses the ftp command with the -inv switches. 
#-i turns off interactive prompting. 
#-n Restrains FTP from attempting the auto-login feature.
#-v enables verbose and progress. 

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


cd ../email/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/email/js/ *.min.js
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/email/ index.html


cd ../iban/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/iban/js/ *.min.js
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/iban/ index.html


cd ../password/js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/password/js/ *.min.js
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/password/ index.html


cd ../allin1/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/allin1/js/ *.min.js
cd ../css/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/allin1/css/ *obfuscated*
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/allin1/css/ *min*
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/allin1/ index.html


cd ../profiles/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/profiles/js/ *.min.js
cd ../css/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/profiles/css/ *obfuscated*
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/profiles/ index.html


cd ../charcount/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/charcount/js/ *.min.js
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/charcount/ index.html

cd ../qr/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/qr/js/ *.min.js
cd ../css/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/qr/css/ *obfuscated*
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/qr/css/ *min*
cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/qr/ index.html


cd ../lorem/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/lorem/js/ *.min.js


cd ../../otrosdc/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/otrosdc/js/ *.min.js


cd ../../crono/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/crono/js/ load_font.js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/crono/js/ *.min.js


cd ../../europeo/js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/europeo/js/ *.min.js

printf "Done"
exit