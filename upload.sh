#!/bin/bash

HOST=albertasensio.es  #This is the FTP servers host or IP address.
USER=alberta             #This is the FTP user that has access to the server.
PASS=7050ll20          #This is the password for the FTP user.

# Call 1. Uses the ftp command with the -inv switches. 
#-i turns off interactive prompting. 
#-n Restrains FTP from attempting the auto-login feature. 
#-v enables verbose and progress. 

ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/ index.html

cd css
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/css/ *obfuscated*

cd ../js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/js/ *.min.js

cd ../email/js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/email/js/ *.min.js

cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/email/ index.html

cd ../iban/js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/iban/js/ *.min.js

cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/iban/ index.html

cd ../password/js
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/password/js/ *.min.js

cd ../
ftp -in -u ftp://$USER:$PASS@$HOST/public_html/generadordni.es/password/ index.html

