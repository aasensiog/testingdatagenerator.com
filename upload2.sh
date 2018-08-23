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


ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/ *.html
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/ *.shtml
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/ sitemap.xml
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/ ads.txt

cd templates/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/templates/ *.html

cd ../css/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/css/ **/*.min.css

cd ../js/
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/js/build/ **/*.min.js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/g2/js/lib/ **/*.min.js

printf "Done"
exit
