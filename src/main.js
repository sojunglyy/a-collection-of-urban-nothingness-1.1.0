import { PlayAudio } from "./utils/playAudio";

//welcoming message
// alert(
//   "Welcome to the waiting room. You've got a voice mail from an unkown sender."
// );

//play the voice mail
const voice = document.querySelector("#voice");
const voiceMailBtn = document.querySelector("#voice-mail-btn");
const togglePlay = () => {
  return voice.paused ? voice.play() : voice.pause();
};

voiceMailBtn.addEventListener("click", togglePlay);

//show the letter
const textThumbnail = document.querySelector("#text-thumbnail");
const text = document.querySelector("#text");

textThumbnail.addEventListener("click", () => {
  return text.className.includes("hidden")
    ? text.classList.remove("hidden")
    : text.classList.add("hidden");
});

PlayAudio();
