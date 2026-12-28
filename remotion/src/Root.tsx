import { Composition, Still, type CalculateMetadataFunction } from "remotion";
import { MyComposition } from "./Composition";
import { Cartoon } from "./cartoon/Cartoon";
import type { Props } from "./cartoon/tipos";
import exemplo from "./cartoon/exemplo.json";
import { CapaEdu, Explica } from "./explica/Explica";
import { CapaIlustra, Ilustra } from "./ilustra/Ilustra";
import { CapaCartoon, CapaClassico } from "./capas/Capas";
import type { PropsEdu } from "./explica/tipos";
import exemploEdu from "./explica/exemplo.json";

// A duração vem da voz (plano.duracao, em segundos).
const metaCartoon: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: Math.ceil(props.plano.duracao * 30),
});

const metaExplica: CalculateMetadataFunction<PropsEdu> = ({ props }) => ({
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
      <Composition
        id="Explica"
        component={Explica}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={300}
        defaultProps={{ plano: exemploEdu as unknown as PropsEdu["plano"], audio: null }}
        calculateMetadata={metaExplica}
      />
      <Composition
        id="Ilustra"
        component={Ilustra}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={300}
        defaultProps={{ plano: exemploEdu as unknown as PropsEdu["plano"], audio: null }}
        calculateMetadata={metaExplica}
      />
      <Still id="CapaIlustra" component={CapaIlustra} width={1080} height={1920} defaultProps={{ plano: exemploEdu as unknown as PropsEdu["plano"], audio: null }} />
      <Still id="CapaClassico" component={CapaClassico} width={1080} height={1920} defaultProps={{ plano: exemplo as unknown as Props["plano"], audio: null }} />
      <Still id="CapaCartoon" component={CapaCartoon} width={1080} height={1920} defaultProps={{ plano: exemplo as unknown as Props["plano"], audio: null }} />
      <Still id="CapaEdu" component={CapaEdu} width={1080} height={1920} defaultProps={{ plano: exemploEdu as unknown as PropsEdu["plano"], audio: null }} />
    </>
  );
};
