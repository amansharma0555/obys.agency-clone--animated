function locomotiveAnimation(){
    gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();


}


function loader(){
    


var t1 = gsap.timeline();

t1.from(".line h1",{
    y : 150,
    stagger : .3,
    duration : 0.6,
    delay : 0.5
})

t1.from("#line1-part1 ", {
    opacity : 0,
    onStart : function(){
        var h5Timer = document.querySelector("#line1-part1 h5");

        var count = 0;
        setInterval(function(){
            if(count >100) {
             return
             }
            h5Timer.textContent  = count;
            count++
            },40)
                }
                })

t1.to(".line h2",{
    animationName : "loader-anime",
    opacity : 1
})

t1.to("#loader",{
    opacity : 0,
    duration : .2,
    delay : 4.1
})

t1.from("#page1",{
    delay : 0.2,
    y : 1200,
    opacity : 0,
    duration : 0.5,
    ease: Power4
})

t1.to("#loader",{
    display : "none",
    duration : 0.2

})

t1.from("#nav",{
    opacity : 0,
})

t1.from("#hero1 h1,#hero2 h1, #hero3 h2 ,#hero4 h1",{
    y : 200,
    stagger : 0.2
})

t1.from("#page2",{
    opacity : 0
},"-=2")

}

function CursorAnimation(){
    Shery.mouseFollower({
        skew: true,
        ease: "cubic-bezier(0.23, 1, 0.320, 1)",
        duration: 1,
      });
    
    
    Shery.makeMagnet("#nav-part2 h4");
}


function shreyjsAnimation(){
    Shery.imageEffect(".image3",{
        style: 2,
        config : {"resolutionXY":{"value":100},"distortion":{"value":false},"mode":{"value":-3},"mousemove":{"value":0},"modeA":{"value":1},"modeN":{"value":0},"speed":{"value":1,"range":[-500,500],"rangep":[-10,10]},"frequency":{"value":50,"range":[-800,800],"rangep":[-50,50]},"angle":{"value":0.5,"range":[0,3.141592653589793]},"waveFactor":{"value":1.4,"range":[-3,3]},"color":{"value":10212607},"pixelStrength":{"value":3,"range":[-20,100],"rangep":[-20,20]},"quality":{"value":5,"range":[0,10]},"contrast":{"value":1,"range":[-25,25]},"brightness":{"value":1,"range":[-1,25]},"colorExposer":{"value":0.18,"range":[-5,5]},"strength":{"value":0.2,"range":[-40,40],"rangep":[-5,5]},"exposer":{"value":8,"range":[-100,100]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":0.6285574462147591},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":false},"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":true},"maskVal":{"value":1.31,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":0},"noise_speed":{"value":0.2,"range":[0,10]},"metaball":{"value":0.46,"range":[0,2]},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.41,"range":[0,2]},"noise_scale":{"value":6.11,"range":[0,100]}},
        gooey : true
      });
}



var video_container = document.querySelector("#video-container")
var video = document.querySelector("#video-container video")
video_container.addEventListener("mouseenter",function(){
    video_container.addEventListener("mousemove",function(dets){

        gsap.to(".mouseFollower",{
            opacity : 0
        })
        gsap.to("#video-cursor",{
            left : dets.x - 420,
            y : dets.y -200
        });
    });
}); 

video_container.addEventListener("mouseleave",function(){
    gsap.to(".mouseFollower",{
        opacity : 1
    })
    gsap.to("#video-cursor",{
        top: "8%",
    right: "15%"
    });
});
var flag = 0;
video_container.addEventListener("click",function(){
    if( flag == 0) {
    video.play(),
    video.style.opacity = 1,
    document.querySelector("#video-cursor").innerHTML = `<i class="ri-pause-fill"></i>`
    gsap.to("#video-cursor",{
        scale : 0.5
    })

flag = 1}
else{
    video.pause(),
    video.style.opacity = 0,
    document.querySelector("#video-cursor").innerHTML = `<i class="ri-play-fill"></i>`
    gsap.to("#video-cursor",{
        scale : 1
    })
flag = 0
}
})

loader();
CursorAnimation();
locomotiveAnimation();
shreyjsAnimation();


document.addEventListener("mousemove",function(dets){
    gsap.to("#flag",{
        x : dets.x,
        y : dets.y
    })
})

document.querySelector("#hero3").addEventListener("mouseenter", function(){
    gsap.to("#flag",{
        opacity : 1
    })
})

document.querySelector("#hero3").addEventListener("mouseleave", function(){
    gsap.to("#flag",{
        opacity : 0
    })
})