import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin, DrawSVGPlugin, useGSAP)
gsap.defaults({ ease: 'expo.out', duration: 0.8 })

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
export { gsap, ScrollTrigger, SplitText, MorphSVGPlugin, useGSAP }

// Instância do Lenis compartilhada (null quando a rolagem suave está desligada)
export const lenisRef = { current: null }
