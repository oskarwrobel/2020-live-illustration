import Scenes, { type SceneDestructor } from "../../../../core/scenes";
import { query } from "../../../../core/query";
import { gsap } from "gsap";

import createSvgElement from "../../../../core/createsvgelement";
import escHandler from "../../../../core/eschandler";
import hoverHandler from "../../../../core/hoverhandler";
import sendEvent from "../../../../core/sendevent";
import createBackButton from "../../../backbutton/createbackbutton";

import drawerSvgData from "./images/drawer.svg";

import "./style.css";

export default function drawerSceneCreator(scenes: Scenes): SceneDestructor {
  const element = scenes.element;
  const escHandlerDestructor = escHandler(() => {
    scenes.show("room");
    sendEvent("drawer-scene", "leave", "Esc");
  });

  createSvgElement(drawerSvgData, { id: "drawer-inside", class: "plan" }, element);

  createBackButton(element, () => {
    scenes.show("room");
    sendEvent("drawer-scene", "leave", "Button");
  });

  sendEvent("drawer-scene", "enter");

  let eventTimeoutId: ReturnType<typeof setTimeout>;

  let floppyAnimation: gsap.core.Timeline | gsap.core.Tween = gsap
    .timeline({ delay: 3 })
    .to("#silver", { x: -30, y: -16 })
    .to("#silver", { x: 0, y: 0, duration: 0.1 });

  hoverHandler(query("#floppy"), {
    enter: () => {
      floppyAnimation.kill();
      floppyAnimation = gsap.to("#silver", { x: -30, y: -16 });
      eventTimeoutId = setTimeout(() => {
        sendEvent("drawer-scene", "Floppy disc hovered");
      }, 500);
    },
    leave: () => {
      floppyAnimation.kill();
      floppyAnimation = gsap.to("#silver", { x: 0, y: 0, duration: 0.1 });
      clearInterval(eventTimeoutId);
    },
  });

  return function destroy(): void {
    escHandlerDestructor();
    floppyAnimation.kill();
  };
}
