/*
      ManAIc - Euclidean Rhythms + Delay Madness
      - Bout where I can take this before hard coding melodies
*/

// tb303 style filter envelope control between 0 & 1 values for useful range
register('acidenv', (x, pat) => pat.lpf(100)
  .lpenv(x * 9).lps(.2).lpd(.12).lpq(2)
)

setcpm(120/4)
//setcpm(60/4)

const main_drums = sound(`
[-  -  oh - ] [-  oh  -  - ] [oh  -  -  - ] [-  -  -  - ],
[hh hh*2 -  - ] [hh -  hh*2 - ] [hh -  hh - ] [hh -  hh - ],
[-  -  -  - ] [cp -  -  - ] [-  -  -  - ] [cp -  -  - ],
[bd -  -  - ] [-  -  -  bd] [-  -  bd - ] [-  -  -  bd]
`).bank("tr808")

const choir = n("[0 0*2] [5 5*2] [3 3*2] [5 5*2]").chord("<Ebm@3 Bb7>").voicing().transpose(24)
  .attack(0.1)
  .degradeBy(0.05)
  .gain(0.20)
  .delay(.245)
  .phaser(sine.slow(4)).phaserdepth("0.85")
  .release(".25")
  .s("gm_synth_choir")

// low acid sound: 0.295
const main_mel = (rng, seed, acid) => n(irand(rng).rib(seed, 2)).chord("<Ebm@3 Bb7>*2").voicing()
  .struct("<x(8,16) [x(12,16), x(3, 16)]> <[x(3,8), x(8,16)] [x(8,16), x(3, 16)]>").slow(2)
  .acidenv(acid)
  .delay(0.427)
  .degradeBy(0.01)
  .release(".5")
  .gain(5)
  .s("supersaw").pianoroll()

const bass_wob = note("<[eb1 eb2]*8 [eb1 eb2]*8 [eb1 eb2]*8 [bb1 bb0]*8>")
  .phaser(sine.slow(4)).phaserdepth("0.85")
  .s("supersaw")

// MAIN SONG
let song = arrange(
  [4, main_mel(21, 5211, .19).octave("1").gain(5).release(".75").degradeBy("0").delay(".75")],
  [4, stack(main_mel(21, 5211, .19).octave("1").release(".75"), main_drums.gain("<[0 0 0 0 .05 .15 .15 .25 .33 .45] .45@3>"))],
  [4, stack(main_mel(21, 5211, .19).octave("1").release(".75"), main_drums.gain(".45"), main_mel(7, 100, .295).octave("1").gain('2'))],
  [8, stack(choir, main_drums.gain(".45"), main_mel(7, 100, .2).octave("1"), bass_wob, main_mel(14, 100, .295).octave("-3").gain(".8").delay("0"))],
  [4, stack(main_drums.gain(.35), main_mel(21, 5211, .21).octave("1").release(".75").degradeBy("0").delay(".75"), choir.gain(.35))],
  [8, stack(main_drums.gain(".35"), main_mel(14, 101, .55).octave("-1").gain(".55").degradeBy(0), main_mel(21, 5211, .21).octave("1").release(".75").degradeBy("0").delay(".75"))],
  [4, stack(main_drums.gain(".35"), main_mel(14, 5211, .55).octave("0").gain(".55").degradeBy(0), main_mel(21, 5211, .21).octave("1").release(".75").degradeBy("0").delay(".75"))],
  // IF Serious, probably a hard coded melody based on the line above :p
  [4, stack(main_drums.gain(".35"), main_mel(14, 101, .55).octave("-1").gain(".55").degradeBy(0), main_mel(21, 5211, .21).octave("1").release(".75").degradeBy("0").delay(".75"))],
  [4, stack(main_drums.gain(.35), main_mel(21, 5211, .21).octave("1").release(".75").degradeBy("0").delay(".75"), choir.gain(.35))],
  [4, stack(main_mel(21, 5211, .21).octave("1").release(".75").degradeBy("0").delay(".75"), choir.gain(.35))],
  [4, main_mel(21, 5211, .21).octave("1").release("<.75 .75 1 1>").degradeBy("0").delay("<.75 .75 1 1>").gain("<4 3 2 1>")],
  [8, silence]
);

$:song
