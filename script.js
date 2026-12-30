class BadgeValidator {
    constructor() {
        this.badgeText = document.getElementById('badgeText');
        this.badgeSize = document.getElementById('badgeSize');
        this.badge = document.getElementById('badge');
        this.badgeTextDisplay = document.getElementById('badgeTextDisplay');
        this.charCount = document.getElementById('charCount');
        this.charLimit = document.getElementById('charLimit');
        this.statusMessage = document.getElementById('statusMessage');
        this.measurement = document.getElementById('measurement');
        this.preview = document.querySelector('.preview-image');
        this.guide = document.querySelector('.guide-line');
        this.sizeConfigs = {small: {charLimit: 12}, medium: {charLimit: 8}};
        this.segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('fa', {granularity: 'grapheme'}) : null;
        this.measureFrame = 0;
        this.initialize();
    }

    initialize() {
        this.badgeText.addEventListener('input', () => this.updatePreview());
        this.badgeSize.addEventListener('change', () => this.updateSizeConfig());
        window.addEventListener('resize', () => this.scheduleMeasurement());
        if (typeof ResizeObserver === 'function') {
            this.resizeObserver = new ResizeObserver(() => this.scheduleMeasurement());
            this.resizeObserver.observe(this.preview);
            this.resizeObserver.observe(this.badge);
        }
        // Re-evaluate only after the actual local font is ready.
        if (document.fonts) document.fonts.ready.then(() => this.scheduleMeasurement());
        this.updateSizeConfig();
    }

    updateSizeConfig() {
        const size = this.badgeSize.value;
        const config = this.sizeConfigs[size];
        this.charLimit.textContent = config.charLimit;
        this.badge.classList.toggle('large', size === 'medium');
        // Keep the text so the same copy can be compared across sizes.
        this.updatePreview();
    }

    updatePreview() {
        const value = this.badgeText.value;
        this.badgeTextDisplay.textContent = value || 'تخفیف';
        this.charCount.textContent = this.segmenter
            ? Array.from(this.segmenter.segment(value)).length
            : Array.from(value).length;
        this.scheduleMeasurement();
    }

    scheduleMeasurement() {
        if (this.measureFrame) cancelAnimationFrame(this.measureFrame);
        this.measureFrame = requestAnimationFrame(() => {
            this.measureFrame = 0;
            this.checkOverflow();
        });
    }

    checkOverflow() {
        const badgeRect = this.badge.getBoundingClientRect();
        const guideRect = this.guide.getBoundingClientRect();
        const allowed = Math.max(0, guideRect.left - badgeRect.left);
        const overflowWidth = Math.max(0, badgeRect.right - guideRect.left);
        const overflowing = overflowWidth > 0.01;
        if (overflowing) {
            const start = Math.min(100, Math.max(0, 100 - overflowWidth / badgeRect.width * 100));
            this.badge.style.setProperty('--overflow-start', start + '%');
            this.badge.style.setProperty('--overflow-width', Math.min(overflowWidth, badgeRect.width) + 'px');
        } else {
            this.badge.style.removeProperty('--overflow-start');
            this.badge.style.removeProperty('--overflow-width');
        }
        this.badge.classList.toggle('overflow', overflowing);
        this.statusMessage.classList.toggle('overflow', overflowing);
        this.statusMessage.textContent = overflowing
            ? 'بیشتر از عرض مجاز · ' + Math.ceil(overflowWidth).toLocaleString('fa-IR') + ' پیکسل اضافه'
            : 'در محدودهٔ عرض مجاز';
        this.measurement.textContent = 'عرض بج: ' + badgeRect.width.toLocaleString('fa-IR', {maximumFractionDigits:1})
            + ' پیکسل / عرض مجاز: ' + allowed.toLocaleString('fa-IR', {maximumFractionDigits:1}) + ' پیکسل';
    }
}

document.addEventListener('DOMContentLoaded', () => new BadgeValidator());
