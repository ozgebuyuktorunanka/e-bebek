import expect from 'expect';
import { Logger } from './Logger'; 

const logger = new Logger();
/**
 * Kullanım:
 *   const wait = new Wait(page);
 *   await wait.forVisible(page.getByRole('button', { name: 'Gönder' }));
 *   await wait.forUrl(/dashboard/);
 *   const res = await wait.forResponse('** /api/login');
 */
class Wait {
  static DEFAULT_TIMEOUT = 10_000;

  constructor(page, defaultTimeout = Wait.DEFAULT_TIMEOUT) {
    this.page = page;
    this.defaultTimeout = defaultTimeout;
  }

  // ──────────────────────────────────────────────
  //  Element durumuna dayalı beklemeler
  // ──────────────────────────────────────────────

  /** Element DOM'da ve görünür olana kadar bekler. */
  async forVisible(locator, timeout = this.defaultTimeout) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /** Element gizlenene (veya DOM'dan kalkana) kadar bekler. */
  async forHidden(locator, timeout = this.defaultTimeout) {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /** Element DOM'a eklenene kadar bekler (görünür olması şart değil). */
  async forAttached(locator, timeout = this.defaultTimeout) {
    await locator.waitFor({ state: 'attached', timeout });
  }

  /** Element DOM'dan tamamen kaldırılana kadar bekler. */
  async forDetached(locator, timeout = this.defaultTimeout) {
    await locator.waitFor({ state: 'detached', timeout });
  }

  /** Element etkin (enabled) olana kadar bekler. */
  async forEnabled(locator, timeout = this.defaultTimeout) {
    await expect(locator).toBeEnabled({ timeout });
  }

  /** Element belirtilen metni içerene kadar bekler. */
  async forText(locator, text, timeout = this.defaultTimeout) {
    await expect(locator).toHaveText(text, { timeout });
  }

  /** Belirli bir locator'ın eşleştiği eleman sayısı beklenen değere ulaşana kadar bekler. */
  async forCount(locator, count, timeout = this.defaultTimeout) {
    await expect(locator).toHaveCount(count, { timeout });
  }

  // ──────────────────────────────────────────────
  //  Sayfa / navigasyon beklemeleri
  // ──────────────────────────────────────────────

  /** URL belirtilen kalıba uyana kadar bekler. */
  async forUrl(url, timeout = this.defaultTimeout) {
    await this.page.waitForURL(url, { timeout });
  }

  /**
   * Sayfa load state'ini bekler.
   * 'networkidle' kullanımından kaçın — Playwright bunu önermiyor;
   * bunun yerine somut bir elemanı/yanıtı beklemek daha güvenilirdir.
   */
  async forLoadState(state = 'load', timeout = this.defaultTimeout) {
    await this.page.waitForLoadState(state, { timeout });
  }

  // ──────────────────────────────────────────────
  //  Network beklemeleri
  // ──────────────────────────────────────────────

  /** Belirtilen URL kalıbına uyan bir HTTP yanıtını bekler ve döndürür. */
  async forResponse(urlOrPredicate, timeout = this.defaultTimeout) {
    return this.page.waitForResponse(urlOrPredicate, { timeout });
  }

  /** Belirtilen URL kalıbına uyan bir HTTP isteğini bekler ve döndürür. */
  async forRequest(urlOrPredicate, timeout = this.defaultTimeout) {
    return this.page.waitForRequest(urlOrPredicate, { timeout });
  }

  // ──────────────────────────────────────────────
  //  Özel koşul beklemeleri
  // ──────────────────────────────────────────────

  /**
   * Tarayıcı bağlamında çalışan bir koşul fonksiyonu true dönene kadar bekler.
   *   await wait.forCondition('() => window.appReady === true');
   */
  async forCondition(predicate, timeout = this.defaultTimeout) {
    await this.page.waitForFunction(predicate, { timeout });
  }

  /**
   * Genel amaçlı polling: verilen async assertion geçene kadar tekrar dener.
   * Web-first assertion'ların yetmediği özel kontroller için (örn. dosya
   * sistemi, DB durumu) idealdir.
   */
  async until(assertion, options) {
    await expect(async () => {
      await assertion();
    }).toPass({
      timeout: options?.timeout ?? this.defaultTimeout,
      intervals: options?.intervals,
    });
  }

  // ──────────────────────────────────────────────
  //  Son çare: sabit bekleme (kullanma!)
  // ──────────────────────────────────────────────

  /**
   * @deprecated Sabit bekleme bir ANTI-PATTERN'dir ve flaky testlere yol açar.
   * Yalnızca koşula dayalı bir alternatifin gerçekten mümkün olmadığı nadir
   * durumlarda (örn. debounce/animasyon) kullan. Her çağrı uyarı loglar.
   */
  async hardWait(ms) {
    logger.warn(
      `hardWait(${ms}ms) kullanıldı — bu bir anti-pattern. ` +
        `Mümkünse koşula dayalı bir wait ile değiştir.`,
    );
    await this.page.waitForTimeout(ms);
  }
}
export { Wait };