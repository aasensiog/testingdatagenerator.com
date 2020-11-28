#/bin/bash

grunt pre;
cd dist;
python2 -m SimpleHTTPServer 8000;