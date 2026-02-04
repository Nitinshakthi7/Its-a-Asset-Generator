import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Dimensions, FurnitureItem } from '../types';
import { PIXELS_PER_METER } from '../constants';
import { Box, Layers, MousePointer2, RotateCw, RotateCcw, Trash2, Magnet, Move, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ChevronUp, ChevronDown, Palette } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import ItemPropertiesPanel from './ItemPropertiesPanel';

interface DesignCanvasProps {
  dimensions: Dimensions;
  items: FurnitureItem[];
  backgroundImage?: string | null;
  onUpdateItem: (id: string, updates: Partial<FurnitureItem>) => void;
  onRemoveItem: (id: string) => void;
  onSelectItem: (id: string | null) => void;
  selectedItemId: string | null;
}

const SNAP_INCREMENT = 0.05; // 5cm snapping

// --- Procedural Texture Generators ---
const createWoodTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#967159'; // Base wood color
    ctx.fillRect(0, 0, 512, 512);
    // Draw Grain
    for (let i = 0; i < 60; i++) {
      ctx.strokeStyle = `rgba(80, 50, 30, ${Math.random() * 0.2 + 0.1})`;
      ctx.lineWidth = Math.random() * 30 + 5;
      ctx.beginPath();
      ctx.moveTo(Math.random() * 512, 0);
      ctx.bezierCurveTo(Math.random() * 512, 170, Math.random() * 512, 340, Math.random() * 512, 512);
      ctx.stroke();
    }
    // Noise
    const imageData = ctx.getImageData(0,0,512,512);
    for(let i=0; i<imageData.data.length; i+=4){
        const noise = (Math.random() - 0.5) * 20;
        imageData.data[i] += noise;
        imageData.data[i+1] += noise;
        imageData.data[i+2] += noise;
    }
    ctx.putImageData(imageData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
};

const createFabricTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#cccccc';
    ctx.fillRect(0, 0, 512, 512);
    // Cross hatch
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 2;
    for(let i=0; i<512; i+=4) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }
    // Noise
    const imageData = ctx.getImageData(0,0,512,512);
    for(let i=0; i<imageData.data.length; i+=4){
        const noise = (Math.random() - 0.5) * 15;
        imageData.data[i] += noise;
        imageData.data[i+1] += noise;
        imageData.data[i+2] += noise;
    }
    ctx.putImageData(imageData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
};

const createBrushedMetalTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#eeeeee';
    ctx.fillRect(0, 0, 256, 256);
    // Streaks
    for(let i=0; i<1000; i++) {
        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.1})`;
        const w = Math.random() * 100 + 20;
        const h = Math.random() * 2 + 1;
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        ctx.fillRect(x, y, w, h);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
};

// Texture Cache (Lazy Init)
let textures: {
    wood?: THREE.Texture;
    fabric?: THREE.Texture;
    metal?: THREE.Texture;
} = {};

const getTextures = () => {
    if (!textures.wood) textures.wood = createWoodTexture();
    if (!textures.fabric) textures.fabric = createFabricTexture();
    if (!textures.metal) textures.metal = createBrushedMetalTexture();
    return textures as { wood: THREE.Texture, fabric: THREE.Texture, metal: THREE.Texture };
};

// --- Procedural Furniture Generation (Decision-Grade Realistic) ---
const createFurnitureMesh = (item: FurnitureItem): THREE.Group => {
    // Validate dimensions - default to 1m if NaN or invalid
    const w = (typeof item.width === 'number' && !isNaN(item.width) && item.width > 0) ? item.width : 1;
    const d = (typeof item.depth === 'number' && !isNaN(item.depth) && item.depth > 0) ? item.depth : 1;
    let h = (typeof item.height === 'number' && !isNaN(item.height) && item.height > 0) ? item.height : 1;

    const group = new THREE.Group();
    group.userData = { id: item.id, isItem: true, color: item.color, dimensions: { width: w, depth: d, height: h } };
    
    // --- Advanced Material Library with Textures ---
    const tex = getTextures();
    const primaryColor = new THREE.Color(item.color);
    
    // Helper to Clone/Tint Material
    const getFabricMat = () => new THREE.MeshStandardMaterial({ 
        map: tex.fabric, 
        color: primaryColor, 
        roughness: 0.9, 
        bumpMap: tex.fabric,
        bumpScale: 0.02
    });

    const getWoodMat = (darken = 1) => {
        const c = primaryColor.clone().multiplyScalar(darken);
        return new THREE.MeshStandardMaterial({ 
            map: tex.wood, 
            color: c, 
            roughness: 0.6,
            metalness: 0.05
        });
    };

    const getMetalMat = (color: number | THREE.Color = 0xffffff) => new THREE.MeshStandardMaterial({
        map: tex.metal,
        color: color,
        roughness: 0.3,
        metalness: 0.8
    });

    const materials = {
        primary: new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.7 }),
        fabric: getFabricMat(),
        wood: getWoodMat(),
        woodDark: getWoodMat(0.6),
        stainlessSteel: getMetalMat(0xdddddd),
        chrome: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 1.0 }),
        blackGlass: new THREE.MeshPhysicalMaterial({ color: 0x050505, roughness: 0.05, metalness: 0.8, transmission: 0.0 }),
        glassTransparent: new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, opacity: 0.4, transparent: true, roughness: 0.05 }),
        plasticWhite: new THREE.MeshStandardMaterial({ color: 0xfdfdfd, roughness: 0.3 }),
        plasticBlack: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4 }),
        digitalDisplay: new THREE.MeshBasicMaterial({ color: 0x00ffcc }),
        emissiveRed: new THREE.MeshBasicMaterial({ color: 0xff0000 }),
        plantGreen: new THREE.MeshStandardMaterial({ color: 0x4aa96c, roughness: 0.8 }),
        soil: new THREE.MeshStandardMaterial({ color: 0x3e2723, roughness: 1.0 }),
        mirror: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.0, metalness: 1.0 }),
        speakerMesh: new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9, bumpScale: 0.1 })
    };

    // Helper: Add Mesh with UV adjustment
    const addMesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, r: [number, number, number] = [0,0,0]) => {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        mesh.rotation.set(r[0], r[1], r[2]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
        return mesh;
    };

    // Helper: Add Badge (Brand Name)
    const addBadge = (x: number, y: number, z: number) => {
        addMesh(new THREE.BoxGeometry(0.06, 0.015, 0.005), materials.chrome, x, y, z);
    };

    const cat = item.category.toLowerCase();
    const name = item.name.toLowerCase();

    // --- Logic Router ---

    if (cat.includes('fridge') || cat.includes('refrigerator')) {
        const bodyMat = name.includes('black') ? materials.plasticBlack : materials.stainlessSteel;
        const doorThick = 0.05;
        addMesh(new THREE.BoxGeometry(w, h, d - doorThick), bodyMat, 0, h/2, -doorThick/2);

        if (name.includes('french') || w > 0.8) {
            const drawerH = h * 0.3;
            const doorH = h - drawerH;
            addMesh(new THREE.BoxGeometry(w - 0.02, drawerH - 0.02, doorThick), bodyMat, 0, drawerH/2, d/2 - doorThick/2);
            addMesh(new THREE.CylinderGeometry(0.015, 0.015, w * 0.8).rotateZ(Math.PI/2), materials.chrome, 0, drawerH - 0.05, d/2 + 0.02);
            const doorW = (w/2) - 0.01;
            addMesh(new THREE.BoxGeometry(doorW, doorH - 0.02, doorThick), bodyMat, -w/4, drawerH + doorH/2, d/2 - doorThick/2);
            addMesh(new THREE.BoxGeometry(doorW, doorH - 0.02, doorThick), bodyMat, w/4, drawerH + doorH/2, d/2 - doorThick/2);
            addMesh(new THREE.CylinderGeometry(0.015, 0.015, doorH * 0.6), materials.chrome, -0.05, drawerH + doorH/2, d/2 + 0.02);
            addMesh(new THREE.CylinderGeometry(0.015, 0.015, doorH * 0.6), materials.chrome, 0.05, drawerH + doorH/2, d/2 + 0.02);
        } else {
            const topH = h * 0.3;
            const botH = h - topH;
            addMesh(new THREE.BoxGeometry(w-0.01, botH-0.02, doorThick), bodyMat, 0, botH/2, d/2 - doorThick/2);
            addMesh(new THREE.BoxGeometry(w-0.01, topH-0.02, doorThick), bodyMat, 0, botH + topH/2, d/2 - doorThick/2);
            addMesh(new THREE.CylinderGeometry(0.015, 0.015, botH * 0.3), materials.chrome, -w/2 + 0.05, botH - 0.2, d/2 + 0.02);
            addMesh(new THREE.CylinderGeometry(0.015, 0.015, topH * 0.5), materials.chrome, -w/2 + 0.05, botH + 0.15, d/2 + 0.02);
        }
        
    } else if (cat.includes('oven') || cat.includes('stove') || cat.includes('range')) {
        const cooktopH = h > 0.9 ? 0.9 : h; 
        const backguardH = h > 0.9 ? h - 0.9 : 0;
        const bodyMat = materials.stainlessSteel;

        addMesh(new THREE.BoxGeometry(w, cooktopH, d), bodyMat, 0, cooktopH/2, 0);

        const doorH = cooktopH * 0.6;
        const doorW = w - 0.05;
        addMesh(new THREE.BoxGeometry(doorW, doorH, 0.03), bodyMat, 0, cooktopH/2, d/2 + 0.01);
        addMesh(new THREE.BoxGeometry(doorW * 0.7, doorH * 0.6, 0.01), materials.blackGlass, 0, cooktopH/2, d/2 + 0.02);
        addMesh(new THREE.CylinderGeometry(0.015, 0.015, doorW * 0.8).rotateZ(Math.PI/2), materials.chrome, 0, cooktopH - 0.15, d/2 + 0.05);

        const grateMat = materials.plasticBlack;
        const grateGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.02);
        addMesh(grateGeo, grateMat, -w/4, cooktopH + 0.01, -d/4);
        addMesh(grateGeo, grateMat, w/4, cooktopH + 0.01, -d/4);
        addMesh(grateGeo, grateMat, -w/4, cooktopH + 0.01, d/4);
        addMesh(grateGeo, grateMat, w/4, cooktopH + 0.01, d/4);

        if (backguardH > 0) {
            addMesh(new THREE.BoxGeometry(w, backguardH, 0.08), bodyMat, 0, cooktopH + backguardH/2, -d/2 + 0.04);
            addMesh(new THREE.BoxGeometry(0.12, 0.04, 0.01), materials.digitalDisplay, 0, cooktopH + backguardH/2, -d/2 + 0.085);
        }

    } else if (cat.includes('washer') || cat.includes('dryer') || cat.includes('laundry')) {
        const bodyMat = materials.plasticWhite;
        addMesh(new THREE.BoxGeometry(w, h, d), bodyMat, 0, h/2, 0);
        addMesh(new THREE.BoxGeometry(w, 0.15, 0.02), materials.plasticWhite, 0, h - 0.075, d/2 + 0.01);
        addMesh(new THREE.TorusGeometry(w*0.35, 0.04, 8, 24).rotateX(Math.PI/2), materials.chrome, 0, h/2, d/2 + 0.01);
        addMesh(new THREE.SphereGeometry(w*0.32, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.2).rotateX(-Math.PI/2), materials.blackGlass, 0, h/2, d/2);

    } else if (cat.includes('sofa') || cat.includes('couch')) {
        const seatH = 0.45;
        const legH = 0.12;
        const armW = 0.15;
        const backThick = 0.2;
        const isChaise = (d > 1.5 && w > 2.2); 

        const legGeo = new THREE.CylinderGeometry(0.03, 0.02, legH);
        
        if (isChaise) {
            const mainD = 0.9;
            const chaiseW = w * 0.35;
            const chaiseL = d;
            addMesh(new THREE.BoxGeometry(chaiseW, seatH - legH, chaiseL), materials.fabric, -w/2 + chaiseW/2, legH + (seatH - legH)/2, 0);
            addMesh(new THREE.BoxGeometry(w - chaiseW, seatH - legH, mainD), materials.fabric, w/2 - (w-chaiseW)/2, legH + (seatH - legH)/2, -d/2 + mainD/2);
            addMesh(new THREE.BoxGeometry(w, h - seatH, backThick), materials.fabric, 0, seatH + (h-seatH)/2, -d/2 + backThick/2);
            addMesh(new THREE.BoxGeometry(armW, seatH + 0.15, mainD), materials.fabric, w/2 - armW/2, legH + (seatH + 0.15)/2, -d/2 + mainD/2);
            addMesh(new THREE.BoxGeometry(armW, seatH + 0.15, chaiseL), materials.fabric, -w/2 + armW/2, legH + (seatH + 0.15)/2, 0);

            addMesh(legGeo, materials.woodDark, -w/2 + 0.1, legH/2, -d/2 + 0.1);
            addMesh(legGeo, materials.woodDark, w/2 - 0.1, legH/2, -d/2 + 0.1);
            addMesh(legGeo, materials.woodDark, -w/2 + 0.1, legH/2, d/2 - 0.1);
            addMesh(legGeo, materials.woodDark, w/2 - 0.1, legH/2, -d/2 + mainD - 0.1); 

        } else {
            addMesh(new THREE.BoxGeometry(w, seatH - legH, d), materials.fabric, 0, legH + (seatH - legH)/2, 0);
            addMesh(new THREE.BoxGeometry(w, h - seatH, backThick), materials.fabric, 0, seatH + (h-seatH)/2, -d/2 + backThick/2);
            addMesh(new THREE.BoxGeometry(armW, seatH + 0.15, d), materials.fabric, -w/2 + armW/2, legH + (seatH + 0.15)/2, 0);
            addMesh(new THREE.BoxGeometry(armW, seatH + 0.15, d), materials.fabric, w/2 - armW/2, legH + (seatH + 0.15)/2, 0);
            
            const legPos = [
                [-w/2+0.1, -d/2+0.1], [w/2-0.1, -d/2+0.1], 
                [-w/2+0.1, d/2-0.1], [w/2-0.1, d/2-0.1]
            ];
            legPos.forEach(pos => addMesh(legGeo, materials.woodDark, pos[0], legH/2, pos[1]));

            const numCushions = w > 1.8 ? 3 : 2;
            const cw = (w - armW*2) / numCushions;
            const cushionGeo = new THREE.BoxGeometry(cw-0.02, 0.1, d-backThick-0.05);
            for(let i=0; i<numCushions; i++) {
                const cx = -w/2 + armW + cw/2 + (i*cw);
                addMesh(cushionGeo, materials.fabric, cx, seatH+0.05, backThick/2);
            }
        }

    } else if (cat.includes('bed')) {
        const frameH = 0.3;
        const mattressH = 0.25;
        const headH = h;
        addMesh(new THREE.BoxGeometry(w, frameH, d), materials.woodDark, 0, frameH/2, 0);
        addMesh(new THREE.BoxGeometry(w-0.05, mattressH, d-0.05), materials.fabric, 0, frameH + mattressH/2, 0); 
        addMesh(new THREE.BoxGeometry(w, headH, 0.1), materials.fabric, 0, headH/2, -d/2 + 0.05);
        const pw = w * 0.4;
        const pillowGeo = new THREE.BoxGeometry(pw, 0.15, 0.4);
        addMesh(pillowGeo, materials.plasticWhite, -w/4, frameH + mattressH + 0.075, -d/2 + 0.4);
        addMesh(pillowGeo, materials.plasticWhite, w/4, frameH + mattressH + 0.075, -d/2 + 0.4);

    } else if (cat.includes('chair') || cat.includes('stool') || name.includes('chair')) {
        const seatH = h * 0.5;
        const seatThick = 0.05;
        const legW = 0.04;
        const mat = name.includes('leather') ? materials.woodDark : materials.wood;
        const seatMat = materials.fabric;

        if (cat.includes('stool')) {
            addMesh(new THREE.CylinderGeometry(w/2, w/2, 0.05), seatMat, 0, h - 0.025, 0);
            addMesh(new THREE.CylinderGeometry(0.02, 0.02, h-0.05), materials.wood, -w/4, (h-0.05)/2, -d/4);
            addMesh(new THREE.CylinderGeometry(0.02, 0.02, h-0.05), materials.wood, w/4, (h-0.05)/2, -d/4);
            addMesh(new THREE.CylinderGeometry(0.02, 0.02, h-0.05), materials.wood, -w/4, (h-0.05)/2, d/4);
            addMesh(new THREE.CylinderGeometry(0.02, 0.02, h-0.05), materials.wood, w/4, (h-0.05)/2, d/4);
        } else if (name.includes('office') || name.includes('ergo')) {
            addMesh(new THREE.BoxGeometry(w, 0.08, d), materials.plasticBlack, 0, seatH, 0); 
            addMesh(new THREE.BoxGeometry(w, h - seatH, 0.05), materials.fabric, 0, seatH + (h-seatH)/2, -d/2 + 0.05); 
            addMesh(new THREE.CylinderGeometry(0.04, 0.04, seatH * 0.8), materials.chrome, 0, (seatH * 0.8)/2, 0); 
            addMesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05), materials.plasticBlack, 0, 0.05, 0);
        } else if (name.includes('armchair') || name.includes('recliner')) {
             const armW = 0.15;
             addMesh(new THREE.BoxGeometry(w, 0.2, d), materials.fabric, 0, 0.3, 0); 
             addMesh(new THREE.BoxGeometry(w, h - 0.3, 0.2), materials.fabric, 0, 0.3 + (h-0.3)/2, -d/2 + 0.1); 
             addMesh(new THREE.BoxGeometry(armW, 0.4, d), materials.fabric, -w/2 + armW/2, 0.4, 0); 
             addMesh(new THREE.BoxGeometry(armW, 0.4, d), materials.fabric, w/2 - armW/2, 0.4, 0);
             addMesh(new THREE.BoxGeometry(w-0.05, 0.1, d-0.05), materials.woodDark, 0, 0.05, 0); 
        } else {
            addMesh(new THREE.BoxGeometry(w, seatThick, seatMat), seatMat, 0, seatH, 0);
            const lgeo = new THREE.BoxGeometry(legW, seatH, legW);
            const inset = 0.05;
            addMesh(lgeo, materials.wood, -w/2 + inset, seatH/2, -d/2 + inset);
            addMesh(lgeo, materials.wood, w/2 - inset, seatH/2, -d/2 + inset);
            addMesh(lgeo, materials.wood, -w/2 + inset, seatH/2, d/2 - inset);
            addMesh(lgeo, materials.wood, w/2 - inset, seatH/2, d/2 - inset);
            addMesh(new THREE.BoxGeometry(w, h - seatH, 0.04), materials.wood, 0, seatH + (h - seatH)/2, -d/2 + 0.02);
        }

    } else if (cat.includes('tv') || cat.includes('monitor') || cat.includes('electronics')) {
        const standH = h * 0.15;
        const screenH = h - standH;
        
        if (name.includes('pc') || name.includes('desktop')) {
            addMesh(new THREE.BoxGeometry(w, h, d), materials.plasticBlack, 0, h/2, 0);
            addMesh(new THREE.BoxGeometry(w-0.04, h-0.1, 0.01), materials.plasticBlack, 0, h/2, d/2+0.005);
            addMesh(new THREE.BoxGeometry(w-0.08, h-0.15, 0.005), materials.digitalDisplay, 0, h/2, d/2+0.01);
            if (name.includes('glass') || name.includes('gaming')) {
                addMesh(new THREE.BoxGeometry(0.005, h-0.04, d-0.04), materials.glassTransparent, -w/2 - 0.005, h/2, 0);
                addMesh(new THREE.BoxGeometry(0.05, 0.05, 0.2), materials.emissiveRed, 0, h/2, 0);
            }

        } else if (name.includes('laptop')) {
             const baseH = 0.015;
             addMesh(new THREE.BoxGeometry(w, baseH, d), materials.plasticBlack, 0, baseH/2, 0); 
             addMesh(new THREE.BoxGeometry(w, h, 0.01), materials.blackGlass, 0, baseH + h/2, -d/2);
        } else if (name.includes('printer')) {
             addMesh(new THREE.BoxGeometry(w, h*0.7, d), materials.plasticWhite, 0, (h*0.7)/2, 0);
             addMesh(new THREE.BoxGeometry(w*0.8, 0.01, d*0.4), materials.plasticWhite, 0, h*0.7, -d/4, [Math.PI/6, 0,0]); 
        } else if (name.includes('keyboard')) {
             addMesh(new THREE.BoxGeometry(w, h, d), materials.plasticBlack, 0, h/2, 0);
             addMesh(new THREE.BoxGeometry(w-0.02, 0.005, d-0.02), materials.digitalDisplay, 0, h, 0);
        } else if (name.includes('speaker')) {
             addMesh(new THREE.BoxGeometry(w, h, d), materials.woodDark, 0, h/2, 0);
             addMesh(new THREE.CylinderGeometry(w*0.35, w*0.35, 0.02), materials.speakerMesh, 0, h*0.7, d/2 + 0.005, [Math.PI/2, 0, 0]); 
             addMesh(new THREE.CylinderGeometry(w*0.35, w*0.35, 0.02), materials.speakerMesh, 0, h*0.3, d/2 + 0.005, [Math.PI/2, 0, 0]); 
        } else {
            if (name.includes('dual')) {
                const singleW = (w / 2) - 0.05;
                addMesh(new THREE.BoxGeometry(singleW, screenH, 0.02), materials.plasticBlack, -w/4, standH + screenH/2, 0, [0, 0.1, 0]);
                addMesh(new THREE.BoxGeometry(singleW - 0.02, screenH - 0.02, 0.005), materials.blackGlass, -w/4, standH + screenH/2, 0.011, [0, 0.1, 0]);
                addMesh(new THREE.BoxGeometry(singleW, screenH, 0.02), materials.plasticBlack, w/4, standH + screenH/2, 0, [0, -0.1, 0]);
                addMesh(new THREE.BoxGeometry(singleW - 0.02, screenH - 0.02, 0.005), materials.blackGlass, w/4, standH + screenH/2, 0.011, [0, -0.1, 0]);
                addMesh(new THREE.BoxGeometry(w * 0.4, 0.01, d * 0.5), materials.stainlessSteel, 0, 0.005, 0); 
                addMesh(new THREE.BoxGeometry(0.08, standH, 0.04), materials.plasticBlack, 0, standH/2, -0.05);
            } else if (name.includes('ultrawide')) {
                const curveSegments = 8;
                const segmentW = w / curveSegments;
                const radius = w * 2; 
                const standW = w * 0.3;
                addMesh(new THREE.BoxGeometry(standW, 0.01, d * 0.6), materials.stainlessSteel, 0, 0.005, 0);
                addMesh(new THREE.BoxGeometry(0.08, standH, 0.04), materials.plasticBlack, 0, standH/2, -0.05);
                for(let i=0; i<curveSegments; i++) {
                    const offset = (i - (curveSegments-1)/2) * segmentW;
                    const angle = offset / radius; 
                    const mesh = new THREE.Mesh(new THREE.BoxGeometry(segmentW + 0.005, screenH, 0.02), materials.plasticBlack);
                    mesh.position.set(Math.sin(angle) * radius, standH + screenH/2, Math.cos(angle) * radius - radius);
                    mesh.rotation.y = angle;
                    group.add(mesh);
                    const glass = new THREE.Mesh(new THREE.BoxGeometry(segmentW, screenH - 0.02, 0.005), materials.blackGlass);
                    glass.position.set(Math.sin(angle) * radius, standH + screenH/2, Math.cos(angle) * radius - radius + 0.012);
                    glass.rotation.y = angle;
                    group.add(glass);
                }
            } else {
                addMesh(new THREE.BoxGeometry(w, screenH, 0.02), materials.plasticBlack, 0, standH + screenH/2, 0);
                addMesh(new THREE.BoxGeometry(w - 0.02, screenH - 0.02, 0.005), materials.blackGlass, 0, standH + screenH/2, 0.011);
                addMesh(new THREE.BoxGeometry(w * 0.3, 0.01, d * 0.5), materials.stainlessSteel, 0, 0.005, 0); 
                addMesh(new THREE.BoxGeometry(0.08, standH, 0.04), materials.plasticBlack, 0, standH/2, -0.05);
            }
        }

    } else if (cat.includes('table') || cat.includes('desk') || cat.includes('dining')) {
        const topThick = 0.04;
        const legH = h - topThick;
        const legW = 0.05;
        const mat = (name.includes('metal') || name.includes('glass')) ? materials.stainlessSteel : materials.wood;
        const topMat = (name.includes('glass')) ? materials.glassTransparent : mat;

        if (cat.includes('round') || name.includes('round')) {
            addMesh(new THREE.CylinderGeometry(w/2, w/2, topThick, 64), topMat, 0, h - topThick/2, 0);
            addMesh(new THREE.CylinderGeometry(0.1, 0.2, legH), mat, 0, legH/2, 0);
            addMesh(new THREE.CylinderGeometry(w*0.6, w*0.6, 0.02), mat, 0, 0.01, 0);
        } else {
            addMesh(new THREE.BoxGeometry(w, topThick, d), topMat, 0, h - topThick/2, 0);
            const inset = 0.1;
            const legGeo = new THREE.BoxGeometry(legW, legH, legW);
            addMesh(legGeo, mat, -w/2 + inset, legH/2, -d/2 + inset);
            addMesh(legGeo, mat, w/2 - inset, legH/2, -d/2 + inset);
            addMesh(legGeo, mat, -w/2 + inset, legH/2, d/2 - inset);
            addMesh(legGeo, mat, w/2 - inset, legH/2, d/2 - inset);
            
            if (cat.includes('desk')) {
                addMesh(new THREE.BoxGeometry(w-0.2, 0.12, d-0.1), mat, 0, h - topThick - 0.06, 0);
                addMesh(new THREE.BoxGeometry(0.1, 0.02, 0.01), materials.chrome, 0, h - topThick - 0.06, d/2 - 0.04);
            }
        }

    } else if (cat.includes('fan') || name.includes('ceiling fan')) {
        const motorR = 0.15;
        const bladeL = (w / 2) - motorR;
        const bladeW = 0.15;
        addMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2), materials.chrome, 0, h - 0.1, 0);
        addMesh(new THREE.CylinderGeometry(motorR, motorR, 0.15), materials.stainlessSteel, 0, h - 0.25, 0);
        const bladeGeo = new THREE.BoxGeometry(bladeL, 0.01, bladeW);
        for(let i=0; i<4; i++) {
            const angle = (i / 4) * Math.PI * 2;
            const mesh = new THREE.Mesh(bladeGeo, materials.woodDark); 
            mesh.position.set(Math.cos(angle) * (motorR + bladeL/2), h - 0.25, Math.sin(angle) * (motorR + bladeL/2));
            mesh.rotation.y = -angle;
            mesh.castShadow = true;
            group.add(mesh);
        }

    } else if (cat.includes('ac') || name.includes('air conditioner')) {
        if (name.includes('window')) {
            addMesh(new THREE.BoxGeometry(w, h, d), materials.plasticWhite, 0, h/2, 0);
            addMesh(new THREE.BoxGeometry(w-0.05, h*0.6, 0.02), materials.plasticBlack, 0, h*0.6, d/2 + 0.01); 
        } else {
            addMesh(new THREE.BoxGeometry(w, h, d), materials.plasticWhite, 0, h/2, 0);
            addMesh(new THREE.BoxGeometry(w-0.1, 0.05, 0.01), materials.plasticWhite, 0, 0.1, d/2 + 0.01, [Math.PI/4, 0, 0]);
            addMesh(new THREE.BoxGeometry(0.1, 0.04, 0.01), materials.digitalDisplay, w/2 - 0.2, h - 0.1, d/2 + 0.01);
        }

    } else if (cat.includes('microwave')) {
        addMesh(new THREE.BoxGeometry(w, h, d), materials.stainlessSteel, 0, h/2, 0);
        addMesh(new THREE.BoxGeometry(w*0.7, h-0.05, 0.02), materials.blackGlass, -w*0.12, h/2, d/2 + 0.01);
        addMesh(new THREE.BoxGeometry(w*0.2, h-0.05, 0.01), materials.plasticBlack, w*0.35, h/2, d/2 + 0.01);
        addMesh(new THREE.BoxGeometry(w*0.15, 0.05, 0.01), materials.digitalDisplay, w*0.35, h - 0.1, d/2 + 0.015);

    } else if (cat.includes('lighting') || name.includes('lamp')) {
        const isDeskLamp = h < 0.8;
        const shadeH = isDeskLamp ? h * 0.3 : 0.35;
        const shadeR = w/2;
        const baseH = 0.02;
        const poleH = h - shadeH - baseH;
        addMesh(new THREE.CylinderGeometry(w/3, w/3, baseH), materials.stainlessSteel, 0, baseH/2, 0); 
        addMesh(new THREE.CylinderGeometry(0.01, 0.01, poleH), materials.stainlessSteel, 0, baseH + poleH/2, 0); 
        addMesh(new THREE.CylinderGeometry(shadeR * 0.4, shadeR, shadeH, 32, 1, true), materials.fabric, 0, baseH + poleH + shadeH/2, 0); 
        addMesh(new THREE.SphereGeometry(0.03), materials.emissiveRed, 0, baseH + poleH + shadeH/2, 0); 

    } else if (cat.includes('rug')) {
        addMesh(new THREE.BoxGeometry(w, 0.02, d), materials.fabric, 0, 0.01, 0);

    } else if (cat.includes('decor') || cat.includes('plant')) {
        if (name.includes('plant')) {
            const potH = h * 0.3;
            const potR = w/2;
            addMesh(new THREE.CylinderGeometry(potR, potR * 0.8, potH), materials.primary, 0, potH/2, 0);
            addMesh(new THREE.CylinderGeometry(potR * 0.9, potR * 0.7, potH - 0.02), materials.soil, 0, potH/2 + 0.02, 0);
            addMesh(new THREE.SphereGeometry(w*0.6), materials.plantGreen, 0, h - w*0.6, 0);
            addMesh(new THREE.SphereGeometry(w*0.5), materials.plantGreen, 0.1, h - w*0.3, 0.1);
        } else if (name.includes('mirror')) {
            addMesh(new THREE.BoxGeometry(w, h, 0.02), materials.wood, 0, h/2, 0);
            addMesh(new THREE.BoxGeometry(w-0.1, h-0.1, 0.005), materials.mirror, 0, h/2, 0.015);
        } else {
             addMesh(new THREE.BoxGeometry(w, h, d), materials.primary, 0, h/2, 0);
        }

    } else if (cat.includes('cabinet') || cat.includes('dresser') || cat.includes('storage') || cat.includes('bookshelf')) {
        addMesh(new THREE.BoxGeometry(w, h, d), materials.wood, 0, h/2, 0);
        
        if (cat.includes('book') || name.includes('shelf')) {
            const numShelves = Math.floor(h / 0.4);
            const shelfGap = (h - 0.1) / numShelves;
            
            group.clear(); 
            addMesh(new THREE.BoxGeometry(0.02, h, d), materials.wood, -w/2 + 0.01, h/2, 0);
            addMesh(new THREE.BoxGeometry(0.02, h, d), materials.wood, w/2 - 0.01, h/2, 0);
            addMesh(new THREE.BoxGeometry(w, h, 0.02), materials.wood, 0, h/2, -d/2 + 0.01);
            for(let i=0; i<=numShelves; i++) {
                addMesh(new THREE.BoxGeometry(w-0.04, 0.02, d-0.02), materials.wood, 0, 0.05 + i*shelfGap, 0);
            }
        } else {
            const numSections = Math.floor(w / 0.6) || 1;
            const sectionW = w / numSections;
            for(let i=0; i<numSections; i++) {
                const cx = -w/2 + sectionW/2 + (i*sectionW);
                addMesh(new THREE.BoxGeometry(sectionW - 0.02, h - 0.1, 0.02), materials.wood, cx, h/2, d/2 + 0.01);
                addMesh(new THREE.BoxGeometry(0.02, 0.2, 0.02), materials.chrome, cx + 0.2, h/2, d/2 + 0.02);
            }
        }

    } else {
        addMesh(new THREE.BoxGeometry(w, h, d), materials.primary, 0, h/2, 0);
        addBadge(0, h - 0.1, d/2 + 0.01);
    }
    
    const hitGeo = new THREE.BoxGeometry(w, h, d);
    const hitMesh = new THREE.Mesh(hitGeo, new THREE.MeshBasicMaterial({ visible: false }));
    hitMesh.position.set(0, h/2, 0);
    group.add(hitMesh);

    return group;
};

// --- Three.js Component ---
const ThreeView: React.FC<{
  dimensions: Dimensions;
  items: FurnitureItem[];
  backgroundImage?: string | null;
  selectedItemId: string | null;
  isVisible: boolean;
  snapEnabled: boolean;
  onSelectItem: (id: string | null) => void;
  onUpdateItem: (id: string, updates: Partial<FurnitureItem>) => void;
}> = ({ dimensions, items, backgroundImage, selectedItemId, isVisible, snapEnabled, onSelectItem, onUpdateItem }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const selectionHelperRef = useRef<THREE.BoxHelper | null>(null);
  const dragPlaneRef = useRef<THREE.Mesh | null>(null);
  
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  
  const itemsMapRef = useRef<Map<string, THREE.Group>>(new Map());
  const itemsGroupRef = useRef<THREE.Group | null>(null);
  
  const isDraggingRef = useRef(false);
  const dragOffsetRef = useRef(new THREE.Vector3());
  const activeDragIdRef = useRef<string | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // Initial Setup
  useEffect(() => {
    if (!mountRef.current) return;

    // Default to valid dimensions even if container is 0 to avoid NaN
    const width = mountRef.current.clientWidth || 1;
    const height = mountRef.current.clientHeight || 1;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f8fafc');
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(dimensions.width * 0.5, Math.max(dimensions.width, dimensions.length) * 1.2, dimensions.length * 1.2);
    camera.lookAt(dimensions.width / 2, 0, dimensions.length / 2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = false; 
    controls.mouseButtons = {
        LEFT: null, 
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.ROTATE
    };
    controls.target.set(dimensions.width / 2, 0, dimensions.length / 2);
    controlsRef.current = controls;

    const boxHelper = new THREE.BoxHelper(new THREE.Object3D(), 0x2563eb);
    boxHelper.visible = false;
    scene.add(boxHelper);
    selectionHelperRef.current = boxHelper;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 12, 8);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    const floorGeo = new THREE.PlaneGeometry(dimensions.width, dimensions.length);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    floor.position.set(dimensions.width / 2, 0, dimensions.length / 2);
    scene.add(floor);

    const grid = new THREE.GridHelper(Math.max(dimensions.width, dimensions.length), Math.max(dimensions.width, dimensions.length), 0xcccccc, 0xe5e7eb);
    grid.position.set(dimensions.width / 2, 0.005, dimensions.length / 2);
    scene.add(grid);

    // ============================================================================
    // PROCEDURAL WALLS - Phase 1
    // ============================================================================
    // Generate walls from room dimensions
    const wallHeight = dimensions.height || 2.7;
    const wallThickness = 0.15;
    const wallMaterial = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,  // Light grey
      roughness: 0.8,
      metalness: 0.1
    });

    // North wall (y = 0, along x-axis)
    const northWallGeo = new THREE.BoxGeometry(dimensions.width, wallHeight, wallThickness);
    const northWall = new THREE.Mesh(northWallGeo, wallMaterial);
    northWall.position.set(dimensions.width / 2, wallHeight / 2, -wallThickness / 2);
    northWall.castShadow = true;
    northWall.receiveShadow = true;
    scene.add(northWall);

    // South wall (y = length, along x-axis)
    const southWallGeo = new THREE.BoxGeometry(dimensions.width, wallHeight, wallThickness);
    const southWall = new THREE.Mesh(southWallGeo, wallMaterial);
    southWall.position.set(dimensions.width / 2, wallHeight / 2, dimensions.length + wallThickness / 2);
    southWall.castShadow = true;
    southWall.receiveShadow = true;
    scene.add(southWall);

    // West wall (x = 0, along y-axis)
    const westWallGeo = new THREE.BoxGeometry(wallThickness, wallHeight, dimensions.length);
    const westWall = new THREE.Mesh(westWallGeo, wallMaterial);
    westWall.position.set(-wallThickness / 2, wallHeight / 2, dimensions.length / 2);
    westWall.castShadow = true;
    westWall.receiveShadow = true;
    scene.add(westWall);

    // East wall (x = width, along y-axis)
    const eastWallGeo = new THREE.BoxGeometry(wallThickness, wallHeight, dimensions.length);
    const eastWall = new THREE.Mesh(eastWallGeo, wallMaterial);
    eastWall.position.set(dimensions.width + wallThickness / 2, wallHeight / 2, dimensions.length / 2);
    eastWall.castShadow = true;
    eastWall.receiveShadow = true;
    scene.add(eastWall);

    const dragPlaneGeo = new THREE.PlaneGeometry(100, 100);
    dragPlaneGeo.rotateX(-Math.PI / 2);
    const dragPlaneMat = new THREE.MeshBasicMaterial({ visible: false });
    const dragPlane = new THREE.Mesh(dragPlaneGeo, dragPlaneMat);
    scene.add(dragPlane);
    dragPlaneRef.current = dragPlane;

    const group = new THREE.Group();
    scene.add(group);
    itemsGroupRef.current = group;

    const handleResize = (entries: ResizeObserverEntry[]) => {
        if (!Array.isArray(entries) || !entries.length) return;
        const entry = entries[0];
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        
        if (w > 0 && h > 0 && cameraRef.current && rendererRef.current) {
            cameraRef.current.aspect = w / h;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(w, h);
        }
    };
    
    resizeObserverRef.current = new ResizeObserver(handleResize);
    resizeObserverRef.current.observe(mountRef.current);

    const handlePointerDown = (event: PointerEvent) => {
        if (!rendererRef.current || !cameraRef.current) return;
        if (event.button !== 0) return; 

        const rect = rendererRef.current.domElement.getBoundingClientRect();
        mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
        const intersects = raycasterRef.current.intersectObjects(group.children, true);

        if (intersects.length > 0) {
            let obj = intersects[0].object;
            while (obj.parent && obj.parent !== group) {
                obj = obj.parent;
            }

            if (obj.userData.id) {
                onSelectItem(obj.userData.id);
                activeDragIdRef.current = obj.userData.id;
                isDraggingRef.current = true;
                
                const intersectPoint = intersects[0].point;
                dragOffsetRef.current.copy(intersectPoint).sub(obj.position);
                
                if (dragPlaneRef.current) {
                    dragPlaneRef.current.position.y = intersectPoint.y;
                    dragPlaneRef.current.updateMatrixWorld();
                }

                controls.enabled = false;
                document.body.style.cursor = 'grabbing';
            }
        } else {
            onSelectItem(null);
        }
    };

    const handlePointerMove = (event: PointerEvent) => {
        if (!isDraggingRef.current || !activeDragIdRef.current || !rendererRef.current || !cameraRef.current || !dragPlaneRef.current) return;

        const rect = rendererRef.current.domElement.getBoundingClientRect();
        mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
        const intersects = raycasterRef.current.intersectObject(dragPlaneRef.current);

        if (intersects.length > 0) {
            const point = intersects[0].point;
            const obj = itemsMapRef.current.get(activeDragIdRef.current);
            
            if (obj) {
                let newCenterX = point.x - dragOffsetRef.current.x;
                let newCenterZ = point.z - dragOffsetRef.current.z;

                const w = obj.userData.dimensions?.width || 1;
                const d = obj.userData.dimensions?.depth || 1;

                let newTopLeftX = newCenterX - (w / 2);
                let newTopLeftY = newCenterZ - (d / 2);

                if (snapEnabled) {
                    newTopLeftX = Math.round(newTopLeftX / SNAP_INCREMENT) * SNAP_INCREMENT;
                    newTopLeftY = Math.round(newTopLeftY / SNAP_INCREMENT) * SNAP_INCREMENT;
                }

                if (newTopLeftX < 0) newTopLeftX = 0;
                if (newTopLeftY < 0) newTopLeftY = 0;
                if (newTopLeftX > dimensions.width - w) newTopLeftX = dimensions.width - w;
                if (newTopLeftY > dimensions.length - d) newTopLeftY = dimensions.length - d;

                const finalCenterX = newTopLeftX + (w / 2);
                const finalCenterZ = newTopLeftY + (d / 2);

                obj.position.set(finalCenterX, obj.position.y, finalCenterZ);
                
                if(selectionHelperRef.current) selectionHelperRef.current.update();
                
                onUpdateItem(activeDragIdRef.current, { x: newTopLeftX, y: newTopLeftY });
            }
        }
    };

    const handlePointerUp = () => {
        if (isDraggingRef.current) {
             isDraggingRef.current = false;
             activeDragIdRef.current = null;
             controls.enabled = true;
             document.body.style.cursor = 'default';
        }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    let animationId = 0;
    const animate = () => {
        animationId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    };
    animate();

    return () => {
        if (resizeObserverRef.current) resizeObserverRef.current.disconnect();
        if (renderer.domElement) {
             renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
        }
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        cancelAnimationFrame(animationId);
        renderer.dispose();
        itemsMapRef.current.clear();
    };
  }, []);

  // Handle visibility changes - resize renderer when 3D view becomes visible
  useEffect(() => {
    if (isVisible && mountRef.current && rendererRef.current && cameraRef.current) {
      // Small delay to ensure container has proper dimensions after display change
      requestAnimationFrame(() => {
        if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
        const w = mountRef.current.clientWidth || 800;
        const h = mountRef.current.clientHeight || 600;
        if (w > 0 && h > 0) {
          rendererRef.current.setSize(w, h);
          cameraRef.current.aspect = w / h;
          cameraRef.current.updateProjectionMatrix();
        }
      });
    }
  }, [isVisible]);

  // Sync Items
  useEffect(() => {
    if (!itemsGroupRef.current) return;
    const activeIds = new Set(items.map(i => i.id));
    
    // Remove
    const itemsToRemove: string[] = [];
    itemsMapRef.current.forEach((mesh, id) => {
        if (!activeIds.has(id)) {
             itemsGroupRef.current?.remove(mesh);
             itemsToRemove.push(id);
        }
    });
    itemsToRemove.forEach(id => itemsMapRef.current.delete(id));

    // Add/Update
    items.forEach(item => {
        let mesh = itemsMapRef.current.get(item.id);
        
        // Check if color changed, if so recreate mesh
        if (mesh && mesh.userData.color !== item.color) {
            itemsGroupRef.current?.remove(mesh);
            mesh.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.geometry.dispose();
                    if (Array.isArray(child.material)) {
                        child.material.forEach((m: THREE.Material) => m.dispose());
                    } else {
                        child.material.dispose();
                    }
                }
            });
            mesh = undefined;
        }

        if (!mesh) {
            mesh = createFurnitureMesh(item);
            itemsGroupRef.current?.add(mesh);
            itemsMapRef.current.set(item.id, mesh);
        }
        
        if (activeDragIdRef.current !== item.id) {
            // Validate dimensions for position calculation
            const itemW = (typeof item.width === 'number' && !isNaN(item.width) && item.width > 0) ? item.width : 1;
            const itemD = (typeof item.depth === 'number' && !isNaN(item.depth) && item.depth > 0) ? item.depth : 1;
            const centerX = (item.x || 0) + itemW / 2;
            const centerZ = (item.y || 0) + itemD / 2;
            const elevation = item.elevation || 0;
            mesh.position.set(centerX, elevation, centerZ);
        }

        const rot = typeof item.rotation === 'number' ? item.rotation : 0;
        mesh.rotation.y = -rot * (Math.PI / 180);
        
        // Store validated dimensions
        const validW = (typeof item.width === 'number' && !isNaN(item.width) && item.width > 0) ? item.width : 1;
        const validD = (typeof item.depth === 'number' && !isNaN(item.depth) && item.depth > 0) ? item.depth : 1;
        mesh.userData.dimensions = { width: validW, depth: validD };
        mesh.userData.id = item.id;
    });
    
    if (selectedItemId && selectionHelperRef.current) {
        const mesh = itemsMapRef.current.get(selectedItemId);
        if (mesh) {
            selectionHelperRef.current.setFromObject(mesh);
            selectionHelperRef.current.visible = true;
            selectionHelperRef.current.update();
        } else {
            selectionHelperRef.current.visible = false;
        }
    } else {
        if (selectionHelperRef.current) selectionHelperRef.current.visible = false;
    }
  }, [items, selectedItemId]);

  const handleNudge = (axis: 'x' | 'y' | 'elevation', delta: number) => {
      if (!selectedItemId) return;
      const item = items.find(i => i.id === selectedItemId);
      if (!item) return;

      const updates: Partial<FurnitureItem> = {};
      const newX = axis === 'x' ? item.x + delta : item.x;
      const newY = axis === 'y' ? item.y + delta : item.y;
      const newEl = axis === 'elevation' ? (item.elevation || 0) + delta : (item.elevation || 0);

      // Constraints
      let finalX = newX;
      let finalY = newY;
      
      if (axis === 'x' || axis === 'y') {
         if (finalX < 0) finalX = 0;
         if (finalY < 0) finalY = 0;
         if (finalX > dimensions.width - item.width) finalX = dimensions.width - item.width;
         if (finalY > dimensions.length - item.depth) finalY = dimensions.length - item.depth;
      }
      
      if (axis === 'x') updates.x = finalX;
      if (axis === 'y') updates.y = finalY;
      if (axis === 'elevation') updates.elevation = Math.max(0, newEl);

      onUpdateItem(item.id, updates);
  };

  return (
    <div className="relative w-full h-full">
        <div ref={mountRef} className="w-full h-full cursor-default outline-none" />
        
        {/* On-screen controls for 3D */}
        {isVisible && selectedItemId && (
            <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-6 z-10 pointer-events-none">
                
                {/* Elevation */}
                <div className="flex flex-col items-center bg-white/90 backdrop-blur p-1 rounded-xl shadow-xl border border-slate-200 pointer-events-auto">
                    <button onClick={() => handleNudge('elevation', 0.05)} className="p-2 hover:bg-slate-100 text-slate-700 rounded-lg transition-colors active:bg-slate-200" title="Lift Up">
                        <ChevronUp size={24} />
                    </button>
                    <span className="text-[10px] font-bold text-slate-400 uppercase py-1">Hgt</span>
                    <button onClick={() => handleNudge('elevation', -0.05)} className="p-2 hover:bg-slate-100 text-slate-700 rounded-lg transition-colors active:bg-slate-200" title="Lower Down">
                        <ChevronDown size={24} />
                    </button>
                </div>

                {/* Planar Movement */}
                <div className="grid grid-cols-3 gap-1 bg-white/90 backdrop-blur p-2 rounded-xl shadow-xl border border-slate-200 pointer-events-auto">
                    <div />
                    <button onClick={() => handleNudge('y', -0.05)} className="p-2 hover:bg-slate-100 text-slate-700 rounded-lg active:bg-slate-200" title="Move Back"><ArrowUp size={20}/></button>
                    <div />
                    
                    <button onClick={() => handleNudge('x', -0.05)} className="p-2 hover:bg-slate-100 text-slate-700 rounded-lg active:bg-slate-200" title="Move Left"><ArrowLeft size={20}/></button>
                    <div className="flex items-center justify-center text-slate-300"><Move size={16}/></div>
                    <button onClick={() => handleNudge('x', 0.05)} className="p-2 hover:bg-slate-100 text-slate-700 rounded-lg active:bg-slate-200" title="Move Right"><ArrowRight size={20}/></button>
                    
                    <div />
                    <button onClick={() => handleNudge('y', 0.05)} className="p-2 hover:bg-slate-100 text-slate-700 rounded-lg active:bg-slate-200" title="Move Forward"><ArrowDown size={20}/></button>
                    <div />
                </div>
            </div>
        )}
    </div>
  );
};

const DesignCanvas: React.FC<DesignCanvasProps> = ({
  dimensions,
  items,
  backgroundImage,
  onUpdateItem,
  onRemoveItem,
  onSelectItem,
  selectedItemId
}) => {
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D');
  const [snapEnabled, setSnapEnabled] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<{
        type: 'item' | 'pan' | null;
        id: string | null;
        startX: number;
        startY: number;
        initialItemX?: number;
        initialItemY?: number;
    }>({ type: null, id: null, startX: 0, startY: 0 });

  const widthPx = dimensions.width * PIXELS_PER_METER;
  const heightPx = dimensions.length * PIXELS_PER_METER;

  const handleRotate = (direction: 'cw' | 'ccw') => {
      if (!selectedItemId) return;
      const item = items.find(i => i.id === selectedItemId);
      if (!item) return;
      
      const delta = direction === 'cw' ? 45 : -45;
      let newRot = (item.rotation + delta) % 360;
      if (newRot < 0) newRot += 360;
      
      onUpdateItem(selectedItemId, { rotation: newRot });
  };

  const handleMouseDown = (e: React.MouseEvent, id?: string, item?: FurnitureItem) => {
    if (viewMode !== '2D') return;
    e.stopPropagation();

    if (id && item) {
        onSelectItem(id);
        setDragState({
            type: 'item',
            id,
            startX: e.clientX,
            startY: e.clientY,
            initialItemX: item.x,
            initialItemY: item.y
        });
    } else {
        if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('canvas-content')) {
             onSelectItem(null);
        }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (viewMode !== '2D' || !dragState.type) return;

    if (dragState.type === 'item' && dragState.id) {
        const dx = (e.clientX - dragState.startX) / PIXELS_PER_METER;
        const dy = (e.clientY - dragState.startY) / PIXELS_PER_METER;
        
        let newX = (dragState.initialItemX || 0) + dx;
        let newY = (dragState.initialItemY || 0) + dy;
        
        const item = items.find(i => i.id === dragState.id);
        if(!item) return;

        if (snapEnabled) {
            newX = Math.round(newX / SNAP_INCREMENT) * SNAP_INCREMENT;
            newY = Math.round(newY / SNAP_INCREMENT) * SNAP_INCREMENT;
        }

        newX = Math.max(0, Math.min(newX, dimensions.width - item.width));
        newY = Math.max(0, Math.min(newY, dimensions.length - item.depth));

        onUpdateItem(dragState.id, { x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    if (dragState.type) {
        setDragState({ type: null, id: null, startX: 0, startY: 0 });
    }
  };

  return (
    <div className="flex-1 relative bg-slate-100 overflow-hidden flex">
       
       {/* Main Canvas Area */}
       <div className="flex-1 relative">
       {/* Top Controls: View Toggle & Snap */}
       <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-white/90 backdrop-blur p-1.5 rounded-xl shadow-lg border border-slate-200 select-none">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
                onClick={() => setViewMode('2D')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === '2D' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                <Layers size={14} /> 2D
            </button>
            <button 
                onClick={() => setViewMode('3D')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === '3D' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                <Box size={14} /> 3D
            </button>
          </div>
          
          <div className="w-px h-6 bg-slate-200"></div>

          <button
            onClick={() => setSnapEnabled(!snapEnabled)}
            className={`p-2 rounded-lg transition-all ${snapEnabled ? 'bg-blue-50 text-blue-600 ring-2 ring-blue-100' : 'text-slate-400 hover:bg-slate-50'}`}
            title={`Snap to Grid ${snapEnabled ? 'On' : 'Off'} (5cm)`}
          >
             <Magnet size={18} />
          </button>
       </div>

       {/* Bottom Selection Bar */}
       {selectedItemId && (
           <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 bg-white/95 backdrop-blur-sm p-1.5 rounded-2xl shadow-2xl border border-slate-200 flex items-center gap-2 animate-in slide-in-from-bottom-6 zoom-in-95 duration-200 pointer-events-auto">
               
               <div className="flex items-center gap-1 pr-2 border-r border-slate-100">
                    <button 
                        onClick={() => handleRotate('ccw')}
                        className="p-2.5 hover:bg-slate-100 text-slate-600 rounded-xl transition-colors active:scale-95 active:bg-slate-200"
                        title="Rotate Left 45°"
                    >
                        <RotateCcw size={18} />
                    </button>
                    <button 
                        onClick={() => handleRotate('cw')}
                        className="p-2.5 hover:bg-slate-100 text-slate-600 rounded-xl transition-colors active:scale-95 active:bg-slate-200"
                        title="Rotate Right 45°"
                    >
                        <RotateCw size={18} />
                    </button>
               </div>

                {/* Color Picker */}
               <div className="px-2 border-r border-slate-100 h-full flex items-center">
                  <div className="relative group/color" title="Change Item Color">
                    <div className="absolute inset-0 rounded-full border border-black/10 pointer-events-none"></div>
                    <input 
                        type="color" 
                        value={items.find(i => i.id === selectedItemId)?.color || '#cbd5e1'}
                        onChange={(e) => onUpdateItem(selectedItemId, { color: e.target.value })}
                        className="w-8 h-8 p-0 border-0 rounded-full cursor-pointer overflow-hidden shadow-sm transition-transform hover:scale-110"
                    />
                  </div>
               </div>

               <div className="px-3 flex flex-col items-center justify-center gap-0.5 min-w-[100px]">
                   <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Selected</span>
                   <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                       <Move size={12} /> Drag to Move
                   </div>
               </div>

               <div className="pl-2 border-l border-slate-100">
                   <button 
                        onClick={() => { onRemoveItem(selectedItemId); onSelectItem(null); }} 
                        className="p-2.5 hover:bg-red-50 text-red-500 rounded-xl transition-colors active:scale-95 hover:shadow-inner"
                        title="Delete Item"
                   >
                        <Trash2 size={18} />
                   </button>
               </div>
           </div>
       )}

      {/* 2D View Container */}
      <div 
        className="flex-1 overflow-auto relative cursor-default select-none bg-slate-200"
        style={{ display: viewMode === '2D' ? 'block' : 'none' }}
        ref={containerRef}
        onMouseDown={(e) => handleMouseDown(e)}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="min-w-full min-h-full flex items-center justify-center p-32">
        <div 
            className="canvas-content relative bg-white shadow-xl transition-shadow"
            style={{
            width: widthPx,
            height: heightPx,
            border: '4px solid #334155',
            boxSizing: 'content-box'
            }}
        >
            {backgroundImage && (
            <img 
                src={backgroundImage} 
                className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none select-none"
                alt="Floor Plan"
            />
            )}
            <div className="absolute inset-0 canvas-grid opacity-30 pointer-events-none"></div>

            {items.map((item) => {
            const isSelected = selectedItemId === item.id;
            const w = item.width * PIXELS_PER_METER;
            const h = item.depth * PIXELS_PER_METER;

            return (
                <div
                key={item.id}
                onMouseDown={(e) => handleMouseDown(e, item.id, item)}
                className={`absolute flex items-center justify-center p-1 select-none transition-all
                    ${isSelected ? 'z-50' : 'z-20 hover:brightness-95'}`}
                style={{
                    width: w,
                    height: h,
                    left: item.x * PIXELS_PER_METER,
                    top: item.y * PIXELS_PER_METER,
                    backgroundColor: item.color || '#cbd5e1',
                    transform: `rotate(${item.rotation}deg)`,
                    boxShadow: isSelected 
                        ? '0 10px 25px -5px rgba(0,0,0,0.2), 0 0 0 2px #3b82f6' 
                        : '0 2px 4px rgba(0,0,0,0.1)',
                    border: isSelected ? '1px solid #2563eb' : '1px solid rgba(0,0,0,0.1)',
                    cursor: dragState.type === 'item' && dragState.id === item.id ? 'grabbing' : 'grab'
                }}
                >
                <div className="text-[10px] leading-tight text-center font-bold text-slate-800/60 pointer-events-none break-words px-1 select-none">
                    {item.name}
                </div>
                {/* Orientation Indicator */}
                <div className="absolute top-0 w-full h-1.5 bg-black/20"></div>
                
                {/* Selection Details */}
                {isSelected && (
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm pointer-events-none">
                        {item.width}m x {item.depth}m
                    </div>
                )}
                </div>
            );
            })}
        </div>
        </div>
      </div>

      {/* 3D View Container */}
      <div 
        className="flex-1 bg-slate-100 relative overflow-hidden"
        style={{ display: viewMode === '3D' ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center' }}
      >
        <ThreeView 
            dimensions={dimensions} 
            items={items} 
            backgroundImage={backgroundImage} 
            selectedItemId={selectedItemId}
            isVisible={viewMode === '3D'}
            snapEnabled={snapEnabled}
            onSelectItem={onSelectItem}
            onUpdateItem={onUpdateItem}
        />
        
        {viewMode === '3D' && !selectedItemId && (
            <div className="absolute bottom-8 pointer-events-none opacity-40 text-slate-500 text-[10px] font-semibold uppercase tracking-widest text-center">
                Right Click to Orbit &bull; Left Click to Move
            </div>
        )}
      </div>
    </div>
    
    {/* Item Properties Panel - Shows when item is selected */}
    {selectedItemId && items.find(i => i.id === selectedItemId) && (
      <ItemPropertiesPanel
        item={items.find(i => i.id === selectedItemId)!}
        onUpdateItem={onUpdateItem}
      />
    )}
    </div>
  );
};

export default DesignCanvas;