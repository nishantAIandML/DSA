// gsap.to("h1",{
//     y:400,
//     duration:5,
//     delay:1,
//     // rotation:360,
//     color:"blue",
//     // opacity:0,
//     stagger:2,
//     repeat:1,
//     yoyo:true,
// });

let tl=gsap.timeline();
gsap.from("#div1 #page1",{
    x:200,
    delay:2,
    rotate:360,
    duration:4,
    opacity:0,
    scale:0,
    scrollTrigger:{
        trigger:"#div1 #page1",
        scroller:"body",
        markers:true,
        start:"top 60%",
        scrub:2,
    }
})
gsap.from("#div2 #page2",{
    x:200,
    delay:2,
    rotate:360,
    duration:4,
    opacity:0,
    scale:0,
    scrollTrigger:{
        trigger:"#div2 #page2",
        scroller:"body",
        markers:true,
        start:"top 60%",
        scrub:2,
    }
})
gsap.from("#div3 #page3",{
    x:200,
    delay:2,
    rotation:360,
    opacity:0,
    duration:4,
    scale:0,
    scrollTrigger:{
        trigger:"#div3 #page3",
        scroller:"body",
        markers:true,
        start:"top 40%",
        end:"top 70%",
        scrub:2,
    },
})





// tl.to("h1",{
//     y:400,
//     duration:5,
//     delay:1,
//     rotation:360,
//     color:"orange",
//     repeat:1,
//     yoyo:true,
//     // opacity:0,
//     stagger:2,
// })


// gsap.to("#first",{
//     y:200,
//     duration:10,
//     delay:3,
//     rotation:360,
//     color:"blue"
// });
// gsap.to("#second",{
//     y:200,
//     x:50,
//     duration:8,
//     delay:5,
//     rotation:360,
//     color:"blue"
// })
// gsap.to("#third",{
//     y:200,
//     x:100,
//     duration:8,
//     delay:5,
//     rotation:360,
//     color:"blue"
// })
// gsap.to("#fourth",{
//     y:200,
//     x:150,
//     duration:8,
//     delay:5,
//     rotation:360,
//     color:"blue"
// })
// gsap.to("#fifth",{
//     y:200,
//     x:200,
//     duration:8,
//     delay:5,
//     rotation:360,
//     color:"blue"
// })
// gsap.to("#sixth",{
//     y:200,
//     x:250,
//     duration:8,
//     delay:5,
//     rotation:360,
//     color:"blue"
// })
// gsap.to("#seventh",{
//     y:200,
//     x:300,
//     duration:8,
//     delay:5,
//     rotation:360,
//     color:"blue"
// })

// // gsap.from("#first",{
// //     y:200,
// //     duration:10,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // });
// // gsap.from("#second",{
// //     y:200,
// //     x:50,
// //     duration:8,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // })
// // gsap.from("#third",{
// //     y:200,
// //     x:100,
// //     duration:8,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // })
// // gsap.from("#fourth",{
// //     y:200,
// //     x:150,
// //     duration:8,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // })
// // gsap.from("#fifth",{
// //     y:200,
// //     x:200,
// //     duration:8,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // })
// // gsap.from("#sixth",{
// //     y:200,
// //     x:250,
// //     duration:8,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // })
// // gsap.from("#seventh",{
// //     y:200,
// //     x:300,
// //     duration:8,
// //     delay:20,
// //     rotation:360,
// //     color:"blue"
// // })