module.exports = function (grunt) {

    // Project configuration.
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        uglify: {
            my_target: {
                files: [{
                    expand: true,
                    cwd: 'js/src',
                    src: ['**/*.js', '!**/*.min.js'],
                    dest: 'js/build',
                    rename: function (dst, src) {
                        // To keep src js files and make new files as *.min.js :
                        return dst + '/' + src.replace('.js', '.min.js');
                        // Or to override to src :
                        // return src;
                    }
                }]
            }
        },
        'ftp-deploy': {
            build: {
                auth: {
                    host: 'albertasensio.es',
                    port: 21,
                    authKey: 'key'
                },
                src: '.',
                dest: 'www/g2/',
                exclusions: ['js/src', 'node_modules', '.ftppass', '.gitignore', '*.txt', '*.json', 'upload', 'ignore', '.git', '.idea', '.DS_Store'],
                forceVerbose: true
            }
        }
    });

    // Load the plugin that provides the "uglify" task.
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.registerTask('uglify', ['uglify']);


    grunt.loadNpmTasks('grunt-ftp-deploy');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    grunt.registerTask('only_upload', ['ftp-deploy']);
    grunt.registerTask('upload', ['uglify', 'ftp-deploy']);

};
