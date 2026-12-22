window.buildScene = function (sceneIdx, THREE, kit, scene, camera) {
  if (sceneIdx === 0) {
    kit.setupLighting(scene, "daylight");
    scene.add(kit.createGround(0xdbeafe, 80, true));
    const cart = kit.createEverydayProp("cart");
    cart.position.set(-0.9, 0, 0.2);
    scene.add(cart);
    const shelf = kit.createEverydayProp("shelf");
    shelf.position.set(1.5, 0, -2.0);
    scene.add(shelf);
    const shopper = kit.createCharacter({ bodyColor: 0x10b981, accessory: "cap" });
    shopper.position.set(-2.1, 0, 0.8);
    scene.add(shopper);
    camera.position.set(0, 2.6, 8.8);
    camera.lookAt(0, 1.3, -0.5);
    return { cart, shopper };
  }
  kit.setupLighting(scene, "space");
  const light = kit.createEverydayProp("traffic_light");
  light.position.set(-1.3, 0, -1.0);
  scene.add(light);
  const bulb = kit.createEverydayProp("bulb", { scale: 1.4 });
  bulb.position.set(1.2, 1.5, 0.2);
  scene.add(bulb);
  const worker = kit.createCharacter({ bodyColor: 0xf59e0b, accessory: "apron" });
  worker.position.set(0.0, 0, 1.5);
  scene.add(worker);
  camera.position.set(0, 2.3, 8.6);
  camera.lookAt(0, 1.8, 0);
  return { bulb, worker };
};
window.updateScene = function (sceneIdx, t, duration, THREE, kit, scene, camera, sceneData, state) {
  if (sceneIdx === 0) {
    state.shopper.animateIdle(t);
    state.cart.position.x = -0.9 + Math.sin(t * 1.4) * 0.25;
    return;
  }
  state.bulb.rotation.y = t * 1.3;
  state.worker.animateIdle(t);
};
