import Button from "../components/Button";
import TimerControl from "../components/TimerControl";

export default function PracticePanel({
  onStart,
  gameConfig,
  setGameConfig,
  mode,
}) {
  // setGameConfig((prev) => {
  //   return { ...prev, mode: "practice" };
  // });
  return (
    <div className="flex justify-evenly">
      <TimerControl gameConfig={gameConfig} setGameConfig={setGameConfig} />
      <Button onClick={onStart} gameConfig={gameConfig} name={"Get Started"}/>
    </div>
  );
}
