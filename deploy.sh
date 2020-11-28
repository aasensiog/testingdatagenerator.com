#/bin/bash

cd /Users/albertasensio/Desktop/github/generadordni.es;
grunt pre;
git add .;
git ci -am 'changes';
git push;
cd /Users/albertasensio/Desktop/github/aasensiog.github.io;
cp -rf ../generadordni.es/dist/* .;
git add .;
git ci -am 'ads again';
git push;
cd /Users/albertasensio/Desktop/github/generadordni.es;
