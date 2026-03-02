window.addEventListener('load', () => {
    const sound = document.querySelectorAll('.sounds');
    const pads = document.querySelectorAll('.pads div');
    const color = [
        '#F5F5DC',
        '#0000FF',
        '#7FFF00',
        '#DC143C',
        '#FF8C00',
        '#E9967A',
    ];

    // funnction for making sounds

    pads.forEach((pad, index) =>{
        pad.addEventListener('click', function() {
            sound[index].play();
            sound[index].currentTime = 0;
        });
    });


});

