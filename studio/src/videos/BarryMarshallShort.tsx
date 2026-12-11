import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame} from "remotion";
import {Canvas} from "@react-three/fiber";
import * as THREE from "three";

const beats=[
 {title:"ET SI C'ÉTAIT UN MICROBE ?",sub:"Le mystère des ulcères",color:"#e7b76a",kind:0},
 {title:"LE STRESS… VRAIMENT ?",sub:"Une vieille certitude médicale",color:"#d9a078",kind:1},
 {title:"UNE BACTÉRIE INATTENDUE",sub:"Barry Marshall & Robin Warren",color:"#8db7b2",kind:2},
 {title:"LE TEST AUDACIEUX",sub:"Helicobacter pylori",color:"#b5a0d0",kind:3},
 {title:"UN TRAITEMENT CHANGE TOUT",sub:"Antibiotiques contre H. pylori",color:"#84b8a0",kind:4},
 {title:"PRIX NOBEL · 2005",sub:"La science avance en questionnant",color:"#e3bd63",kind:5}
];
const captions=[
"Et si un simple microbe était responsable\nde la plupart des ulcères ?",
"Pendant des décennies, on accusait surtout\nle stress et l'acidité.",
"Barry Marshall et Robin Warren observent\nune bactérie spiralée dans l'estomac.",
"Helicobacter pylori pourrait provoquer\nune gastrite et des ulcères.",
"Beaucoup d'ulcères peuvent être traités\nen éliminant la bactérie.",
"En 2005, Marshall et Warren reçoivent\nle prix Nobel de médecine."
];
const Microbe:React.FC=()=> <group>
 <mesh rotation={[0.4,0.2,0.7]}><torusGeometry args={[0.72,0.22,12,48]}/><meshStandardMaterial color="#5c9e91" roughness={0.55}/></mesh>
 {Array.from({length:12},(_,i)=><mesh key={i} position={[Math.cos(i*Math.PI/6)*0.9,Math.sin(i*Math.PI/6)*0.9,0]} rotation={[0,0,i*Math.PI/6]}><cylinderGeometry args={[0.035,0.035,0.48,8]}/><meshStandardMaterial color="#456f70"/></mesh>)}
</group>;
const Person:React.FC<{x:number}> = ({x})=><group position={[x,-0.55,0]}>
 <mesh position={[0,0.15,0]}><capsuleGeometry args={[0.38,0.8,6,12]}/><meshStandardMaterial color="#ece9df"/></mesh>
 <mesh position={[0,0.92,0]}><sphereGeometry args={[0.32,24,20]}/><meshStandardMaterial color="#d8a77f"/></mesh>
 <mesh position={[-0.12,1.0,0.29]}><sphereGeometry args={[0.07,12,10]}/><meshStandardMaterial color="#25252b"/></mesh>
 <mesh position={[0.12,1.0,0.29]}><sphereGeometry args={[0.07,12,10]}/><meshStandardMaterial color="#25252b"/></mesh>
</group>;
const Scene3D:React.FC<{kind:number;color:string}> = ({kind,color})=>{
 const f=useCurrentFrame();
 return <Canvas camera={{position:[0,0,7],fov:38}}>
  <ambientLight intensity={1.3}/><directionalLight position={[3,5,6]} intensity={2}/>
  <mesh position={[0,-1.6,-0.6]}><boxGeometry args={[8,0.22,3]}/><meshStandardMaterial color={color}/></mesh>
  {kind===0||kind===3?<Microbe/>:null}
  {kind===1?<><mesh><sphereGeometry args={[1.35,32,24]}/><meshStandardMaterial color="#d68b70"/></mesh><mesh position={[0,0,0.9]}><torusGeometry args={[0.72,0.3,16,48]}/><meshStandardMaterial color="#e7b49c"/></mesh></>:null}
  {kind===2?<><Person x={-0.85}/><Person x={0.85}/><mesh position={[0,-0.2,0.2]}><cylinderGeometry args={[0.5,0.5,0.65,24]}/><meshStandardMaterial color="#8ac3d2" transparent opacity={0.8}/></mesh></>:null}
  {kind===4?<><mesh rotation={[0,0,0.3]}><capsuleGeometry args={[0.28,1.2,8,16]}/><meshStandardMaterial color="#f4f0dc"/></mesh><mesh position={[0.45,0.15,0]}><sphereGeometry args={[0.22,24,20]}/><meshStandardMaterial color="#65b99a"/></mesh></>:null}
  {kind===5?<><mesh><cylinderGeometry args={[0.85,0.85,0.18,64]}/><meshStandardMaterial color="#d5a83f" metalness={0.72} roughness={0.24}/></mesh><mesh position={[0,0,0.16]}><torusGeometry args={[0.58,0.08,12,48]}/><meshStandardMaterial color="#f4d77b" metalness={0.65}/></mesh></>:null}
  <group rotation={[0,f*0.006,0]}><mesh position={[0,1.6,-1]}><sphereGeometry args={[0.1,12,12]}/><meshBasicMaterial color="white"/></mesh></group>
 </Canvas>
};
export const BarryMarshallShort:React.FC=()=>{
 const f=useCurrentFrame(); const index=Math.min(5,Math.floor(f/305)); const local=f-index*305; const beat=beats[index];
 const fade=interpolate(local,[0,18,287,305],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 return <AbsoluteFill style={{background:"#f4ead8",fontFamily:"Arial,sans-serif",color:"#24252c"}}>
  <AbsoluteFill style={{opacity:0.12,backgroundImage:"radial-gradient(#625c54 0.8px,transparent 0.8px)",backgroundSize:"12px 12px"}}/>
  <div style={{position:"absolute",top:100,left:70,right:70,fontSize:28,fontWeight:800,letterSpacing:5,color:"#776b60"}}>SCIENCE · EN 60 SECONDES</div>
  <div style={{position:"absolute",top:260,left:65,right:65,fontSize:72,lineHeight:1.02,fontWeight:900,textAlign:"center",opacity:fade}}>{beat.title}</div>
  <div style={{position:"absolute",top:470,left:60,right:60,fontSize:34,textAlign:"center",color:"#76695e"}}>{beat.sub}</div>
  <div style={{position:"absolute",top:590,left:0,right:0,height:850}}><Scene3D kind={beat.kind} color={beat.color}/></div>
  <div style={{position:"absolute",bottom:230,left:70,right:70,padding:"26px 30px",borderRadius:28,background:"rgba(31,35,43,.9)",color:"white",fontSize:39,fontWeight:700,textAlign:"center",lineHeight:1.18,whiteSpace:"pre-line",opacity:fade}}>{captions[index]}</div>
  <div style={{position:"absolute",bottom:105,left:70,right:70,height:7,background:"#d7c8b6",borderRadius:8}}><div style={{height:7,width:(f/1830*100)+"%",background:"#9a6d9d",borderRadius:8}}/></div>
 </AbsoluteFill>
};
