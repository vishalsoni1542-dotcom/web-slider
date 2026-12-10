let images = [
    "https://cdn.pixabay.com/photo/2015/04/19/08/32/flower-729510_640.jpg",
    "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=",
    "https://i0.wp.com/picjumbo.com/wp-content/uploads/amazing-mountain-panorama-beautiful-nature-wallpaper-free-image.jpeg?w=600&quality=80",
    "https://static.vecteezy.com/system/resources/thumbnails/037/998/853/small/ai-generated-cherry-blossom-delight-background-image-generative-ai-free-photo.jpg",
];

let index = 0

function showImage() {
    document.querySelector("#image").src = images[index]
}

showImage()

function next() {
    index++;
    if (index == images.length) {
        index = 0;
    }
    showImage()
}

function previous() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    showImage()
}

setInterval(() => {
    next()
}, 2000)


