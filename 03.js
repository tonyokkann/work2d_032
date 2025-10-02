import { getContext } from "./o3.mo.js";

document.addEventListener("DOMContentLoaded", function(){
    const ctx = getContext("#mycanvas");
    const canvas = document.getElementById("myCanvas");

    // ท้องฟ้า
    ctx.save();
    ctx.translate(-1500, -370);
    ctx.scale(30, 7);
    ctx.fillStyle = "rgba(54, 152, 243, 1)";
    ctx.fillRect(50, 50, 50, 50);
    ctx.restore();

    // แม่น้ำ
    ctx.save();
    ctx.translate(-200, -20);
    ctx.beginPath();
    ctx.scale(3, 3);
    ctx.moveTo(250, 350);       
    ctx.bezierCurveTo( 220, 300, 300, 200, 250, 100);
    ctx.lineWidth = 40;
    ctx.strokeStyle = '#4aa3e0'; 
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // ภูเขาด้านขวา
    ctx.save();
    ctx.translate(700, -20);
    ctx.scale(1.5, 1);
    ctx.beginPath();
    ctx.moveTo(50, 350);      
    ctx.lineTo(250, 100);  
    ctx.lineTo(450, 350);    
    ctx.closePath();
    ctx.fillStyle = "rgba(85, 55, 22, 1)";  
    ctx.fill();
    ctx.restore();

    // ภูเขาด้านซ้าย
    ctx.save();
    ctx.translate(-130,-20);
    ctx.scale(2, 1);
    ctx.beginPath();
    ctx.moveTo(50, 350);       
    ctx.lineTo(250, 100); 
    ctx.lineTo(450, 350);   
    ctx.closePath();
    ctx.fillStyle = "rgba(85, 55, 22, 1)";  
    ctx.fill();
    ctx.restore();

    // บ้าน
    ctx.save();
    ctx.translate(-130, 240);
    ctx.fillStyle = '#ffd699'; 
    ctx.fillRect(150, 150, 100, 80);
    ctx.beginPath();
    ctx.moveTo(140, 150);   
    ctx.lineTo(200, 100);
    ctx.lineTo(260, 150);   
    ctx.closePath();
    ctx.fillStyle = '#cc3300'; 
    ctx.fill();
    ctx.fillStyle = '#804000';
    ctx.fillRect(190, 180, 20, 50);
    ctx.restore();

    ctx.save();
    ctx.translate(140, 240);
    ctx.fillStyle = '#ffd699'; 
    ctx.fillRect(150, 150, 100, 80);
    ctx.beginPath();
    ctx.moveTo(140, 150);   
    ctx.lineTo(200, 100);
    ctx.lineTo(260, 150);   
    ctx.closePath();
    ctx.fillStyle = '#cc3300'; 
    ctx.fill();
    ctx.fillStyle = '#804000';
    ctx.fillRect(190, 180, 20, 50);
    ctx.restore();



    ctx.save();
    ctx.translate(950, 350);
    ctx.scale(0.8, 0.7);
ctx.fillStyle = '#8B5A2B'; // สีน้ำตาลดิน
ctx.fillRect(0, 0, 500, 400);

// วาดไร่ข้าวโพดแบบ bird's eye view
for(let row=0; row<6; row++){
    for(let col=0; col<10; col++){
        const x = 50 + col*40;
        const y = 50 + row*50;
        
        // ลำต้น+ใบรวมเป็นสี่เหลี่ยมบนมุมสูง
        ctx.fillStyle = '#228B22'; // สีเขียวเข้ม
        ctx.fillRect(x, y, 10, 20);
        
        // ฝักข้าวโพดบนยอด
        ctx.fillStyle = '#FFD700'; // สีเหลืองฝักข้าวโพด
        ctx.fillRect(x+2, y-8, 6, 8);
    }
}
ctx.restore();
      

    
    // 🌉 สะพานข้ามแม่น้ำ
    ctx.save();
    ctx.translate(400, 250);
    ctx.scale(0.8, 1);
ctx.fillStyle = '#8B5A2B'; // สีไม้สะพาน
ctx.fillRect(100, 245, 300, 10); // แผ่นไม้สะพาน

// เสาไม้รองรับสะพาน
for(let i=0; i<=6; i++){
    let x = 100 + i*50;
    ctx.fillRect(x, 250, 5, 20);
}

// ราวสะพาน
ctx.beginPath();
ctx.moveTo(100, 245);
ctx.lineTo(100, 235);
ctx.lineTo(400, 235);
ctx.lineTo(400, 245);
ctx.closePath();
ctx.fillStyle = '#8B5A2B';
ctx.fill();
ctx.restore();


ctx.save();
ctx.translate(510, 320);
ctx.scale(1, 1);
ctx.fillStyle = '#ff6600'; // สีตัวรถ
ctx.fillRect(180, 250, 80, 40);

// ⚙️ ห้องคนขับ
ctx.fillStyle = '#cc3300';
ctx.fillRect(180, 230, 40, 20);

// ⚪ ล้อหน้า
ctx.beginPath();
ctx.arc(260, 290, 12, 0, Math.PI*2);
ctx.fillStyle = '#333';
ctx.fill();

// ⚪ ล้อหลัง
ctx.beginPath();
ctx.arc(190, 290, 18, 0, Math.PI*2);
ctx.fillStyle = '#333';
ctx.fill();
ctx.restore();




    ctx.save();
    ctx.translate(100, 100);
    ctx.scale(1.5, 1.5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI*2);
    ctx.arc(25, -10, 25, 0, Math.PI*2);
    ctx.arc(50, 0, 20, 0, Math.PI*2);
    ctx.arc(25, 10, 22, 0, Math.PI*2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(800, 100);
    ctx.scale(1.7, 1.7);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI*2);
    ctx.arc(25, -10, 25, 0, Math.PI*2);
    ctx.arc(50, 0, 20, 0, Math.PI*2);
    ctx.arc(25, 10, 22, 0, Math.PI*2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(360, -10);
    ctx.beginPath();
    ctx.arc(200, 100, 50, 0, Math.PI * 2); // x=200, y=100, radius=50
    ctx.fillStyle = '#FFD700'; // สีเหลืองทอง
    ctx.fill();
    ctx.restore();


    
// สีพื้นถนน
ctx.save();
ctx.translate(-50, 310);
ctx.scale(1, 1);
ctx.fillStyle = '#A0522D'; // สีน้ำตาลเข้มแบบดิน
ctx.fillRect(50, 180, 400, 40); // x, y, width, height
ctx.restore();




    

    });