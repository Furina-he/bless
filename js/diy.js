$(function(){
    var sectionCount = $('#dowebok .section').length;
    var AUTO_SECTION_DELAY = 12000;
    var autoTimer = null;
    var surpriseTimer = null;

    function openSurpriseVideo(delay) {
        window.clearTimeout(surpriseTimer);
        surpriseTimer = window.setTimeout(function () {
            if (window.smoothPageTransition) {
                window.smoothPageTransition('./EasterEgg.html');
            } else {
                window.location.href = './EasterEgg.html';
            }
        }, delay);
    }

    function clearAutoTimer() {
        window.clearTimeout(autoTimer);
        window.clearTimeout(surpriseTimer);
    }

    function scheduleNextSection(index) {
        clearAutoTimer();
        var section = $('#dowebok .section').eq(index - 1);
        var duration = parseInt(section.attr('data-duration'), 10) || AUTO_SECTION_DELAY;

        if (index === sectionCount) {
            openSurpriseVideo(duration);
            return;
        }

        autoTimer = window.setTimeout(function () {
            $.fn.fullpage.moveSectionDown();
        }, duration);
    }

    $('#dowebok').fullpage({
        'navigation': true,
        'navigationPosition':"left",
        'navigationColor':['#fff'],
        'onLeave': function() {
            clearAutoTimer();
        },
        'afterRender': function() {
            scheduleNextSection($('.section.active').index() + 1);
        },
        'afterLoad': function(anchorLink, index) {
            scheduleNextSection(index);
        }
    });
});
