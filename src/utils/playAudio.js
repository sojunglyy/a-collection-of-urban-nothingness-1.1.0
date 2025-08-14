import { audioFiles } from "../data/audioFiles";

export const PlayAudio = () => {
  const audioContainer = document.querySelector(".audio-container");
  const playBtnColor = "rgb(118, 255, 3)";
  const pauseBtnColor = "rgb(189, 189, 189)";

  const createAudioElements = () => {
    audioFiles.forEach((audioFile, index) => {
      // Create an audio element
      const audio = document.createElement("audio");
      audio.src = audioFile;
      audio.loop = "loop";
      audio.id = `audio${index + 1}`;

      // Create a play button
      const playButton = document.createElement("button");
      playButton.style.width = "6em";
      playButton.style.height = "6em";
      playButton.style.borderRadius = "50%";
      playButton.style.margin = "0.8rem";
      playButton.style.border = "2px solid darkgrey";
      playButton.style.background = pauseBtnColor;
      playButton.style.cursor = "pointer";
      playButton.style.flex = "1 1 6em";
      playButton.addEventListener("click", () =>
        toggleAudio(audio, playButton)
      );

      // Append the audio element and play button to the container
      audioContainer.appendChild(audio);
      audioContainer.appendChild(playButton);
    });
  };

  const toggleAudio = (audio, playButton) => {
    if (audio.paused) {
      audio.play();
      playButton.style.background = playBtnColor;
    } else {
      audio.pause();
      playButton.style.background = pauseBtnColor;
    }
  };

  setTimeout(createAudioElements, 3000);
};
