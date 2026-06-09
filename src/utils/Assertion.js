import { expect } from '@playwright/test';

class Assertion {
  // ── Görünürlük / durum ──────────────────────────────

  /** Element görünür mü? */
  static async isVisible(locator, options) {
    await expect(locator).toBeVisible(options);
  }

  /** Element gizli (veya DOM'da yok) mu? */
  static async isHidden(locator, options) {
    await expect(locator).toBeHidden(options);
  }

  /** Element etkin mi? */
  static async isEnabled(locator, options) {
    await expect(locator).toBeEnabled(options);
  }

  /** Element pasif mi? */
  static async isDisabled(locator, options) {
    await expect(locator).toBeDisabled(options);
  }

  /** Checkbox/radio işaretli mi? */
  static async isChecked(locator, options) {
    await expect(locator).toBeChecked(options);
  }

  /** Element odakta mı? */
  static async isFocused(locator, options) {
    await expect(locator).toBeFocused(options);
  }

  // ── Metin / değer ───────────────────────────────────

  /** Tam metin eşleşmesi (string veya RegExp). */
  static async hasText(locator, text, options) {
    await expect(locator).toHaveText(text, options);
  }

  /** İçinde geçen metin (kısmi eşleşme). */
  static async containsText(locator, text, options) {
    await expect(locator).toContainText(text, options);
  }

  /** Input/textarea/select değeri. */
  static async hasValue(locator, value, options) {
    await expect(locator).toHaveValue(value, options);
  }

  /** Element boş mu (metin/çocuk yok)? */
  static async isEmpty(locator, options) {
    await expect(locator).toBeEmpty(options);
  }

  // ── Nitelik / sınıf / sayı ──────────────────────────

  /** Belirli attribute'a (ve değerine) sahip mi? */
  static async hasAttribute(locator, name, value, options) {
    await expect(locator).toHaveAttribute(name, value, options);
  }

  /** Belirli CSS class'a sahip mi? */
  static async hasClass(locator, className, options) {
    await expect(locator).toHaveClass(className, options);
  }

  /** Locator'ın eşleştiği eleman sayısı. */
  static async hasCount(locator, count, options) {
    await expect(locator).toHaveCount(count, options);
  }

  // ── Sayfa ───────────────────────────────────────────

  /** Sayfa URL'i (string veya RegExp). */
  static async hasURL(page, url, options) {
    await expect(page).toHaveURL(url, options);
  }

  /** Sayfa başlığı (string veya RegExp). */
  static async hasTitle(page, title, options) {
    await expect(page).toHaveTitle(title, options);
  }

  // ── Genel değer karşılaştırmaları ───────────────────

  /** İki değer kesin eşit mi (===)? */
  static equals(actual, expected) {
    expect(actual).toBe(expected);
  }

  /** Derin eşitlik (obje/dizi). */
  static deepEquals(actual, expected) {
    expect(actual).toEqual(expected);
  }

  /** Değer "truthy" mi? */
  static isTruthy(value) {
    expect(value).toBeTruthy();
  }

  /** Değer "falsy" mi? */
  static isFalsy(value) {
    expect(value).toBeFalsy();
  }
}

export { Assertion };