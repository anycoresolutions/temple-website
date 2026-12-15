import { DarshanStatus } from "@/components/DarshanStatus";
import { PageHead } from "@/components/PageHead";
import { Timings } from "@/components/Timings";
import { LiveStream, YouTube } from "@/components/YouTube";
import { t, tr } from "@/lib/i18n";
import { pageContext, titled } from "@/lib/page";
import { seasonFor, templeClock } from "@/lib/schedule";

export const generateMetadata = titled("darshanTitle");

export default async function Darshan() {
  const { temple, lang, theme } = await pageContext();
  const current = seasonFor(temple.schedule, templeClock().month);
  const seasons = [current, ...temple.schedule.seasons.filter((s) => s.id !== current.id)];
  return (
    <>
      <PageHead title={t("darshanTitle", lang)} lead={t("darshanLead", lang)} ornament={theme.ornament}>
        <DarshanStatus schedule={temple.schedule} variant="panel" />
      </PageHead>

      <section className="section" aria-label={t("darshanTitle", lang)}>
        <div className="container stack">
          {seasons.map((s) => (
            <Timings key={s.id} season={s} lang={lang} current={s.id === current.id} />
          ))}
          <p className="note">{tr(temple.schedule.note, lang)}</p>
        </div>
      </section>

      <section className="section band" id="live" aria-labelledby="live-head">
        <div className="container">
          <div className="section-head">
            <h2 id="live-head">{t("liveHead", lang)}</h2>
            <p>{tr(temple.live.note, lang)}</p>
          </div>
          <LiveStream channelId={temple.live.youtubeChannelId} poster={temple.live.poster} title={`${t("liveHead", lang)}: ${tr(temple.name, lang)}`} />
        </div>
      </section>

      {temple.videos.length > 0 && (
        <section className="section" aria-labelledby="vid-head" data-reveal>
          <div className="container">
            <h2 id="vid-head">{t("videosHead", lang)}</h2>
            <ul className="video-grid">
              {temple.videos.map((v, i) => (
                <li key={v.youtubeId || i}>
                  <YouTube id={v.youtubeId} title={tr(v.title, lang)} />
                  <p className="video-title">{tr(v.title, lang)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
