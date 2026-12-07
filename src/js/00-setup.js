import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const $=id=>document.getElementById(id);
const cv=$('g');
const TOUCH='ontouchstart' in window||matchMedia('(pointer:coarse)').matches;
const LOW=TOUCH||Math.min(innerWidth,innerHeight)<600;
let VW=innerWidth,VH=innerHeight;

