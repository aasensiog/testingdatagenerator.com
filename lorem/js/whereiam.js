/**
 * Created by aasensio on 24/4/18.
 */

$(document).ready(function() {

    $('#lorem_char_btn').click(function() {
        var char_input = parseInt($('#lorem_char').val()),
            words = generate_words(char_input/3),
            characters = words.substr(0, char_input);

        $('#result_lorem_char').html(characters);
    });

    $('#lorem_word_btn').click(function() {
        var word_input = parseInt($('#lorem_word').val()),
            words = generate_words(word_input);

        $('#result_lorem_word').html(words);
    });

    $('#lorem_sentence_btn').click(function() {
        var sentence_input = parseInt($('#lorem_sentence').val()),
            sentences = generate_sentences(sentence_input);

        var res = $.map(sentences.split('.'), function(val, i) {
            return '<p>' + val + '</p>';
        });
        $('#result_lorem_sentence').html(res);
    });

    
    $('#lorem_char_btn').click();
    $('#lorem_word_btn').click();
    $('#lorem_sentence_btn').click();
    
});

var generate_words = function(words) {
    Lorem.settings.sentence.min = words;
    Lorem.settings.sentence.max = words;
    return Lorem.getSentence(false);
};

var generate_sentences = function(sentences) {

    Lorem.settings.sentence.min = 50;
    Lorem.settings.sentence.max = 50;

    Lorem.settings.paragraph.min = sentences;
    Lorem.settings.paragraph.max = sentences;
    return Lorem.getParagraph(false);
};