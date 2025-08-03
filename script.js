// gsap.from('.header',
//     {
//         duration:1,y:'-100%',ease:'bounce'
//     })
// gsap.from('.link1',
//     {
//         duration:1,opacity:0,delay:1,stagger:.5
//     })
// gsap.from('.leftbar',
//     {
//         duration:1,delay:3,x:'-100%'
//     })
// gsap.from('.rightbar',
//     {
//         duration:1,delay:2.5,x:'-1000%',ease:'circ'
//     })
// gsap.to('.footer',
//     {
//         duration:1,y:0,delay:3.5,ease:'elastic'
//     })
// gsap.fromTo('.button',
//     {
//         scale:0,rotate:720
//     },
//     {
//         duration:1.5,scale:1,rotate:0,delay:4
//     })

const t1=gsap.timeline({defaults:{duration:1}})
t1.from('.header',
    {
        y:'-100%',ease:'bounce'
    })
.from('.link1',
   {
        opacity:0,stagger:.5
    })

.from('.rightbar',
    {
        x:'-1000%',ease:'circ'
    },1)
.from('.leftbar',
    {
        x:'-100%'
    },'<.5')
.to('.footer',
    {
        y:0,ease:'elastic'
    })
.fromTo('.button',
    {
        scale:0,rotate:720
    },
    {
        scale:1,rotate:0
    })
const button=document.querySelector('.button')
button.addEventListener('click',()=>{
    t1.reverse()
})