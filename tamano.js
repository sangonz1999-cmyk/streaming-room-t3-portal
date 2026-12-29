/* las letras de los programas: en una pantalla grande todo se agranda en proporción (en 1920, como el zoom de 125 %).
   Con el zoom del navegador puesto, la ventana mide menos y esto baja solo, así no se agranda dos veces */
(()=>{const f=()=>document.documentElement.style.setProperty("--tam",Math.max(1,Math.min(1.5,innerWidth/1536,innerHeight/720)).toFixed(3));f();addEventListener("resize",f)})();
const TAMLET=()=>parseFloat(document.documentElement.style.getPropertyValue("--tam"))||1;
