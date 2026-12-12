import { Composition, type CalculateMetadataFunction } from "remotion";
import { MyComposition } from "./Composition";
import { Cartoon } from "./cartoon/Cartoon";
import type { Props } from "./cartoon/tipos";
import exemplo from "./cartoon/exemplo.json";

// A duração vem da voz (plano.duracao, em segundos).
const metaCartoon: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: Math.ceil(props.plano.duracao * 30),
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="Cartoon"
        component={Cartoon}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={300}
        defaultProps={{ plano: exemplo as unknown as Props["plano"], audio: null }}
        calculateMetadata={metaCartoon}
      />
    </>
  );
};
