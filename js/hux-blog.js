/*!
 * Clean Blog v1.0.0 (http://startbootstrap.com)
 * Copyright 2015 Start Bootstrap
 * Licensed under Apache 2.0 (https://github.com/IronSummitMedia/startbootstrap/blob/gh-pages/LICENSE)
 */

 /*!
 * Hux Blog v1.6.0 (http://startbootstrap.com)
 * Copyright 2016 @huxpro
 * Licensed under Apache 2.0 
 */

// Tooltip Init
// Unuse by Hux since V1.6: Titles now display by default so there is no need for tooltip
// $(function() {
//     $("[data-toggle='tooltip']").tooltip();
// });


// make all images responsive
/* 
 * Unuse by Hux
 * actually only Portfolio-Pages can't use it and only post-img need it.
 * so I modify the _layout/post and CSS to make post-img responsive!
 */
// $(function() {
//  $("img").addClass("img-responsive");
// });

// responsive tables
$(document).ready(function() {
    $("table").wrap("<div class='table-responsive'></div>");
    $("table").addClass("table");
});

// responsive embed videos
$(document).ready(function() {
    $('iframe[src*="youtube.com"]').wrap('<div class="embed-responsive embed-responsive-16by9"></div>');
    $('iframe[src*="youtube.com"]').addClass('embed-responsive-item');
    $('iframe[src*="vimeo.com"]').wrap('<div class="embed-responsive embed-responsive-16by9"></div>');
    $('iframe[src*="vimeo.com"]').addClass('embed-responsive-item');
});

// Align the catalog with the title, then keep it below the fixed navbar.
jQuery(document).ready(function($) {
    var $catalog = $('.side-catalog');
    var $container = $('.catalog-container');
    var $title = $('.post-meta-header h1');
    if (!$catalog.length || !$title.length) return;

    var catalogTop = 0;
    var fixedTop = 80;

    function positionCatalog() {
        $catalog.toggleClass('fixed', $(window).scrollTop() > catalogTop - fixedTop);
    }

    function alignCatalog() {
        if ($(window).width() <= 1200) {
            $catalog.removeClass('fixed');
            $container.css('padding-top', '');
            return;
        }
        catalogTop = $title.offset().top;
        $container.css('padding-top', Math.max(0, catalogTop - $container.offset().top));
        positionCatalog();
    }

    $(window).on('scroll', function() {
        if ($(window).width() > 1200) positionCatalog();
    });
    $(window).on('load resize', alignCatalog);
    alignCatalog();
});
