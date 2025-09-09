var responsiveSlider = function () {
    var slider = document.getElementById("slider");
    var sliderWidth = slider.offsetWidth;
    var slideList = document.getElementById("slideWrap");
    var count = 1;
    var items = slideList.querySelectorAll("li").length;
    var prev = document.getElementById("prev");
    var next = document.getElementById("next");
    var dots = document.getElementsByClassName("dot");

    function updateDots() {
        for (var i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        dots[count - 1].className += " active";
    }

    window.addEventListener("resize", function () {
        sliderWidth = slider.offsetWidth;
    });

    var prevSlide = function () {
        if (count > 1) {
            count = count - 2;
            slideList.style.left = "-" + count * sliderWidth + "px";
            count++;
        } else if (count === 1) {
            count = items - 1;
            slideList.style.left = "-" + count * sliderWidth + "px";
            count++;
        }
        updateDots();
    };

    var nextSlide = function () {
        if (count < items) {
            slideList.style.left = "-" + count * sliderWidth + "px";
            count++;
        } else if (count === items) {
            slideList.style.left = "0px";
            count = 1;
        }
        updateDots();
    };

    next.addEventListener("click", function (event) {
        event.preventDefault();
        nextSlide();
    });

    prev.addEventListener("click", function (event) {
        event.preventDefault();
        prevSlide();
    });

    setInterval(function () {
        nextSlide();
    }, 6000);
    for (var i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function (event) {
            var dotIndex = Array.prototype.indexOf.call(dots, event.target) + 1;
            count = dotIndex;
            slideList.style.left = "-" + (count - 1) * sliderWidth + "px";
            updateDots();
        });
    }
    updateDots();
};

window.onload = function () {
    responsiveSlider();
};

function $id(id) {
    return document.getElementById(id);
}

function $class(ele) {
    return document.getElementsByClassName(ele);
}
