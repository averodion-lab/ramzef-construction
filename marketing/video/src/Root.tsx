import { Composition } from "remotion";
import { INSERTS_FRAMES, KITCHEN_FRAMES, KitchenWalkthrough, NoInserts, STUDS_FRAMES, StudsToFinished } from "./ramzef/ads";

/* Ramzef video ads, 9:16 1080×1920 at 30 fps.
   Preview: npm run dev   Render: npx remotion render <id> out/<id>.mp4 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="StudsToFinished" component={StudsToFinished} durationInFrames={STUDS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="KitchenWalkthrough" component={KitchenWalkthrough} durationInFrames={KITCHEN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="NoInserts" component={NoInserts} durationInFrames={INSERTS_FRAMES} fps={30} width={1080} height={1920} />
    </>
  );
};
