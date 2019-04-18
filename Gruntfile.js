module.exports = function (grunt) {

    // Project configuration.
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        uglify: {
            options: {
                compress: true,
                mangle: true

            },
            own: {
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
            },
            commonlib: {
                files: {
                    'js/build/lib.min.js': [
                        'js/lib/clipboard.min.js',
                        'js/lib/cookieconsent.min.js',
                        'js/lib/fontawesome-all.min.js',
                        'js/lib/jquery-3.3.1.min.js',
                        'js/lib/jquery.formatter.min.js',
                        'js/lib/popper.min.js'
                    ]
                }
            }

        },
        cssmin: {
            options: {
                mergeIntoShorthands: false,
                roundingPrecision: -1
            },
            target: {
                files: {
                    'css/build/css.min.css': ['css/src/*']
                }
            }
        },
        cacheBust: {
            taskName: {
                options: {
                    assets: [
                        'css/build/css.min.css',
                        'js/build/lib.min.js',
                        'js/build/config.min.js',
                        'js/build/menu.min.js'
                    ]
                },
                src: ['index.html']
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
                dest: 'www/dni/',
                exclusions: ['./js/src', 'favicon', './css/src', 'img/profiles', 'node_modules', '.ftppass', '.gitignore', '*.txt', '*.json', './ignore', '.git', '.idea', '.DS_Store'],
                forceVerbose: true
            }
        },
        clean: ['css/build', 'js/build']
    });

    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.registerTask('uglify', ['uglify']);
    
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.registerTask('cssmin', ['cssmin']);

    grunt.loadNpmTasks('grunt-cache-bust');
    grunt.registerTask('cachebust', ['cacheBust']);

    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-cache-bust');
    grunt.loadNpmTasks('grunt-ftp-deploy');
    grunt.registerTask('upload', ['clean', 'uglify', 'cssmin', 'cacheBust', 'ftp-deploy']);

    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-cache-bust');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.registerTask('pre', ['clean', 'uglify', 'cssmin', 'cacheBust']);

    grunt.loadNpmTasks('grunt-ftp-deploy');
    grunt.registerTask('upload_light', ['ftp-deploy']);

    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.registerTask('limpiar', ['clean']);
};
