import { Composition, Still, AbsoluteFill } from "remotion";
import { WIDTH2, HEIGHT2, FPS2 } from "./config2";
import { StyleOptions2 } from "./options2/StyleOptions2";
import { PaletteOptions2 } from "./options2/PaletteOptions2";
import { CastSheet2 } from "./options2/CastSheet2";
import { BackgroundSet2 } from "./options2/BackgroundSet2";
import { Ep001_2, EP001_DURATION } from "../episodes2/ep001_2/Ep001_2";
import { EP001_BGS } from "../episodes2/ep001_2/backgrounds";
import { LogoSheet2 } from "../brand2/LogoSheet2";
import { IconA, IconB, IconC, Wordmark2, Lockup2 } from "../brand2/Logo2";
import { Outro2, OUTRO2_FRAMES } from "../brand2/Outro2";
import { BrandUsage2, Cover2 } from "../brand2/BrandUsage2";
import { CoverTemplate2, COVER_EP001 } from "../brand2/CoverTemplate2";
import { CoverOptions2 } from "../brand2/CoverOptions2";
import { COVER_IDEAS_EP001, CoverIdeasSheet2, CoverEp002, CoverEp002HooksSheet, CoverEp003, CoverEp003HooksSheet, CoverEp004Opt, CoverEp004HooksSheet, CoverEp005Opt, CoverEp005HooksSheet, CoverEp006Opt, CoverEp006HooksSheet } from "../brand2/CoverIdeas2";
import { CastCheck2 } from "../episodes2/ep002_2/CastCheck2";
import { EP002_BGS } from "../episodes2/ep002_2/backgrounds";
import { Ep002_2, EP002_DURATION } from "../episodes2/ep002_2/Ep002_2";
import { EP003_BGS } from "../episodes2/ep003_2/backgrounds";
import { EP004_BGS } from "../episodes2/ep004_2/backgrounds";
import { EP005_BGS } from "../episodes2/ep005_2/backgrounds";
import { EP006_BGS } from "../episodes2/ep006_2/backgrounds";
import { EP006_FRAMES, FrameWithMark6, StoryboardSheet6 } from "../episodes2/ep006_2/StoryboardFrames6";
import { EP007_BGS } from "../episodes2/ep007_2/backgrounds";
import { EP007_FRAMES, FrameWithMark7, StoryboardSheet7 } from "../episodes2/ep007_2/StoryboardFrames7";
import { EP004_FRAMES, FrameWithMark4, StoryboardSheet4 } from "../episodes2/ep004_2/StoryboardFrames4";
import { EP005_FRAMES, FrameWithMark5, StoryboardSheet5 } from "../episodes2/ep005_2/StoryboardFrames5";
import { Ep003_2, EP003_DURATION } from "../episodes2/ep003_2/Ep003_2";
import { Ep004_2, EP004_DURATION } from "../episodes2/ep004_2/Ep004_2";
import { Ep005_2, EP005_DURATION } from "../episodes2/ep005_2/Ep005_2";
import { Ep006_2, EP006_DURATION } from "../episodes2/ep006_2/Ep006_2";
import { EP003_FRAMES, FrameWithMark3, StoryboardSheet3 } from "../episodes2/ep003_2/StoryboardFrames3";
import { EP002_FRAMES, FrameWithMark, StoryboardSheet2 } from "../episodes2/ep002_2/StoryboardFrames2";

// Placeholder test reel. Real episodes from /episodes2 get registered here.
const Test2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0F3D3E", justifyContent: "center", alignItems: "center" }}>
    <div style={{ color: "#F2C14E", fontSize: 110, fontWeight: 800, fontFamily: "sans-serif" }}>sujhaavsakha</div>
  </AbsoluteFill>
);

export const Root2: React.FC = () => (
  <>
    <Composition id="Test2" component={Test2} durationInFrames={FPS2 * 2} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Still id="StyleOptions2" component={StyleOptions2} width={1800} height={1110} />
    <Composition id="Ep002-2" component={Ep002_2} durationInFrames={EP002_DURATION} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Composition id="Ep003-2" component={Ep003_2} durationInFrames={EP003_DURATION} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Composition id="Ep004-2" component={Ep004_2} durationInFrames={EP004_DURATION} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Composition id="Ep005-2" component={Ep005_2} durationInFrames={EP005_DURATION} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Composition id="Ep006-2" component={Ep006_2} durationInFrames={EP006_DURATION} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Composition id="Ep001-2" component={Ep001_2} durationInFrames={EP001_DURATION} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    {Object.entries(EP001_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="Logo-dp-A" component={() => <IconA size={1080} />} width={1080} height={1080} />
    <Still id="Logo-dp-B" component={() => <IconB size={1080} />} width={1080} height={1080} />
    <Still id="Logo-dp-C" component={() => <IconC size={1080} />} width={1080} height={1080} />
    <Still id="Logo-wordmark" component={() => <Wordmark2 width={2400} />} width={2400} height={960} />
    <Still id="Logo-lockup" component={() => <Lockup2 width={1760} />} width={1760} height={400} />
    <Still id="Logo-lockup-tagline" component={() => <Lockup2 width={1760} tagline />} width={1760} height={480} />
    <Composition id="Outro2" component={Outro2} durationInFrames={OUTRO2_FRAMES} fps={FPS2} width={WIDTH2} height={HEIGHT2} />
    <Still id="Cover-ep001" component={() => <CoverTemplate2 {...COVER_EP001} />} width={WIDTH2} height={HEIGHT2} />
    <Still id="CoverOptions-ep001" component={CoverOptions2} width={1290} height={1580} />
    <Still id="Cover-ep002" component={CoverEp002} width={WIDTH2} height={HEIGHT2} />
    <Still id="Cover-ep003" component={CoverEp003} width={WIDTH2} height={HEIGHT2} />
    <Still id="CoverHooks-ep006" component={CoverEp006HooksSheet} width={1080} height={1380} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Still key={`c6${i}`} id={`CoverOpt-ep006-${i + 1}`} component={() => <CoverEp006Opt i={i} />} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="CoverHooks-ep005" component={CoverEp005HooksSheet} width={1080} height={1380} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Still key={`c5${i}`} id={`CoverOpt-ep005-${i + 1}`} component={() => <CoverEp005Opt i={i} />} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="CoverHooks-ep004" component={CoverEp004HooksSheet} width={1080} height={1380} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Still key={`c4${i}`} id={`CoverOpt-ep004-${i + 1}`} component={() => <CoverEp004Opt i={i} />} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="CoverHooks-ep003" component={CoverEp003HooksSheet} width={1080} height={1380} />
    <Still id="CoverHooks-ep002" component={CoverEp002HooksSheet} width={1420} height={720} />
    <Still id="CoverIdeas-ep001" component={CoverIdeasSheet2} width={1240} height={1570} />
    {COVER_IDEAS_EP001.map(({ C }, i) => <Still key={i} id={`CoverIdea-ep001-${i + 1}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="Ep002-castcheck" component={CastCheck2} width={2200} height={640} />
    <Still id="BrandUsage2" component={BrandUsage2} width={1620} height={1220} />
    <Still id="LogoSheet2" component={LogoSheet2} width={2400} height={1500} />
    {Object.entries(EP002_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    {EP002_FRAMES.map(({ id, C }) => <Still key={id} id={`Ep002-sb-${id}`} component={() => <FrameWithMark C={C} />} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="Ep002-storyboard-1" component={() => <StoryboardSheet2 part={1} />} width={1500} height={1500} />
    <Still id="Ep002-storyboard-2" component={() => <StoryboardSheet2 part={2} />} width={1500} height={1500} />
    {Object.entries(EP003_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    {Object.entries(EP004_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    {Object.entries(EP005_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    {Object.entries(EP006_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    {EP003_FRAMES.map(({ id, C }) => <Still key={id} id={`Ep003-sb-${id}`} component={() => <FrameWithMark3 C={C} />} width={WIDTH2} height={HEIGHT2} />)}
    <Still id="Ep003-storyboard-1" component={() => <StoryboardSheet3 part={1} />} width={1500} height={1500} />
    <Still id="Ep003-storyboard-2" component={() => <StoryboardSheet3 part={2} />} width={1500} height={1500} />
    {EP004_FRAMES.map(({ id, C }) => <Still key={id} id={`Ep004-sb-${id}`} component={() => <FrameWithMark4 C={C} />} width={WIDTH2} height={HEIGHT2} />)}
    {([1, 2, 3] as const).map((p) => <Still key={p} id={`Ep004-storyboard-${p}`} component={() => <StoryboardSheet4 part={p} />} width={1200} height={1440} />)}
    {EP005_FRAMES.map(({ id, C }) => <Still key={id} id={`Ep005-sb-${id}`} component={() => <FrameWithMark5 C={C} />} width={WIDTH2} height={HEIGHT2} />)}
    {([1, 2, 3] as const).map((p) => <Still key={p} id={`Ep005-storyboard-${p}`} component={() => <StoryboardSheet5 part={p} />} width={1200} height={1440} />)}
    {EP006_FRAMES.map(({ id, C }) => <Still key={id} id={`Ep006-sb-${id}`} component={() => <FrameWithMark6 C={C} />} width={WIDTH2} height={HEIGHT2} />)}
    {([1, 2, 3] as const).map((p) => <Still key={p} id={`Ep006-storyboard-${p}`} component={() => <StoryboardSheet6 part={p} />} width={1200} height={1440} />)}
    {Object.entries(EP007_BGS).map(([id, C]) => <Still key={id} id={`Bg-${id}`} component={C} width={WIDTH2} height={HEIGHT2} />)}
    {EP007_FRAMES.map(({ id, C }) => <Still key={id} id={`Ep007-sb-${id}`} component={() => <FrameWithMark7 C={C} />} width={WIDTH2} height={HEIGHT2} />)}
    {([1, 2, 3] as const).map((p) => <Still key={p} id={`Ep007-storyboard-${p}`} component={() => <StoryboardSheet7 part={p} />} width={1200} height={1440} />)}
    <Still id="BackgroundSet2" component={BackgroundSet2} width={1600} height={1500} />
    <Still id="CastSheet2" component={CastSheet2} width={2400} height={1520} />
    <Still id="PaletteOptions2" component={PaletteOptions2} width={2400} height={1300} />
  </>
);
