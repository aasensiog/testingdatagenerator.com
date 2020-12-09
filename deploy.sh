#/bin/bash

cd $HOME/Desktop/github/generadordni.es;
grunt pre;
git add .;
git ci -am 'changes';
git push;
cd $HOME/Desktop/github/aasensiog.github.io;
git pull origin master
cp -rf ../generadordni.es/dist/* .;
git add .;
git ci -am 'ads again';
git push;
cd $HOME/Desktop/github/generadordni.es;
