import { Howl } from "howler";

const sounds = {
  success: new Howl({
    src: ["https://actions.google.com/sounds/v1/cartoon/pop.ogg"],
    volume: 0.5,
  }),
  error: new Howl({
    src: ["https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"],
    volume: 0.5,
  }),
  win: new Howl({
    src: ["https://actions.google.com/sounds/v1/crowds/cheering.ogg"],
    volume: 0.5,
  }),
  lose: new Howl({
    src: ["https://actions.google.com/sounds/v1/cartoon/slide_whistle.ogg"],
    volume: 0.5,
  }),
};

export function playSound(name) {
  if (sounds[name]) sounds[name].play();
}
