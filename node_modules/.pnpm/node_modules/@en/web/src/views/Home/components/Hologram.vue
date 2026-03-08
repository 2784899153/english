<template>
  <canvas ref="hologramRef"></canvas>
</template>

<script setup lang="ts">
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"; // glft模型加载器
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"; // 轨道控制器（用途：模型的拖拽 缩放 旋转）

import { useTemplateRef, ref, onMounted } from "vue";

// 传统获取ref方法
// const hologramRef = ref<HTMLCanvasElement>();

// 新版获取ref方法 ("hologramRef" 对应模版中的ref name)
const hologramRef = useTemplateRef<HTMLCanvasElement>("hologramRef");

// 初始化 three
const initThree = () => {
  // 创建场景 -> 网格（几何+材质）或者 模型（obj gltf ....）  + 相机 + 渲染器 + 灯光（可选）
  const scene = new THREE.Scene();
  // 动画混合器
  let mixer: THREE.AnimationMixer | null = null;
  const clock = new THREE.Clock(); // 创建时钟
  // 创建相机 （fov 角度，aspect 比例，near 近切裁面，far 远切裁面）
  const camera = new THREE.PerspectiveCamera(75, 500 / 250, 0.1, 1000);
  // 设置相机初始位置 (x: number, y: number, z: number)
  camera.position.set(0, 0, 10);
  // 创建模型加载器
  const loader = new GLTFLoader();
  loader.load("/models/hologram/scene.gltf", (gltf) => {
    scene.add(gltf.scene); // 添加模型到场景
    gltf.scene.scale.set(4, 4, 4); // 缩放模型

    // 查看建模师有没有添加动画
    // console.log("查看", gltf.animations);
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(gltf.scene);
      gltf.animations.forEach((clip) => {
        const active = mixer!.clipAction(clip);
        active.play();
      });
    }
  });
  // 环境光
  const ambientLight = new THREE.AmbientLight(0xffffff, 1);
  scene.add(ambientLight);
  // 平行光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
  directionalLight.position.set(5, 10, 7.5);
  scene.add(directionalLight);
  // 创建渲染器
  const renderer = new THREE.WebGLRenderer({
    canvas: hologramRef.value!,
    antialias: true, // 抗锯齿
    alpha: true, // 背景透明 (如果没设置 背景默认是黑色)
    precision: "highp", // 高精度
    powerPreference: "high-performance", // 高性能
  });
  renderer.setSize(500, 250); // 设置渲染器大小
  const controls = new OrbitControls(camera, renderer.domElement); // 创建轨道控制器
  const animate = () => {
    requestAnimationFrame(animate); // 递归但不会死循环， 浏览器控制着，1帧只执行一次
    const delta = clock.getDelta(); // 计算更新时间内 可以播出多少动画
    if (mixer) {
      mixer.update(delta); // 更新混合动画
    }
    scene.rotation.y += 0.002; // 旋转场景
    controls.update(); // 更新轨道控制器
    renderer.render(scene, camera);
  };
  animate(); // 实时更新
};

onMounted(() => {
  initThree();
});
</script>
