import type { IsoConfig } from '../types/os';

export interface IsoOptionItem {
  id: string;
  label: string;
  description: string;
  isoMb: number;
  ramMb: number;
  packages: string[];
  debianPackages: string[];
  recommended?: boolean;
}

export const ISO_LIMIT_MB = 500;

export const BASE_DISTROS: IsoOptionItem[] = [
  {
    id: 'alpine-64',
    label: 'Alpine Linux (musl · 64-bit)',
    description: 'نواة Linux حديثة مع BusyBox ومكتبة musl، مثالية للنسخ فائقة الخفة وأقل استهلاك للذاكرة.',
    isoMb: 58,
    ramMb: 95,
    packages: ['linux-lts', 'openrc', 'busybox', 'xorg-server', 'eudev'],
    debianPackages: [
      'linux-image-amd64',
      'live-boot',
      'live-config',
      'live-config-systemd',
      'systemd-sysv',
      'xserver-xorg-core',
      'xserver-xorg-input-libinput',
      'xserver-xorg-video-fbdev',
      'xserver-xorg-video-vesa',
      'xinit',
      'x11-xkb-utils',
      'dbus-x11',
      'ca-certificates',
    ],
    recommended: true,
  },
  {
    id: 'debian-min',
    label: 'Debian Minimal (glibc · 64-bit)',
    description: 'توافق أوسع مع البرامج التجارية وملفات deb، لكن حجمها الأساسي أكبر قليلاً.',
    isoMb: 122,
    ramMb: 165,
    packages: ['linux-image-amd64', 'systemd-sysv', 'xserver-xorg-core', 'dbus'],
    debianPackages: [
      'linux-image-amd64',
      'live-boot',
      'live-config',
      'live-config-systemd',
      'systemd-sysv',
      'xserver-xorg',
      'xinit',
      'x11-xkb-utils',
      'dbus-x11',
      'ca-certificates',
      'lightdm',
    ],
  },
];

export const DESKTOP_ENVS: IsoOptionItem[] = [
  {
    id: 'icewm',
    label: 'IceWM بنمط ويندوز كلاسيك',
    description: 'شريط مهام سفلي، قائمة ابدأ، وإدارة نوافذ سريعة جداً بأقل من 15 ميغا.',
    isoMb: 14,
    ramMb: 28,
    packages: ['icewm', 'pcmanfm', 'lxappearance', 'papirus-icon-theme'],
    debianPackages: ['icewm', 'pcmanfm', 'lxterminal', 'papirus-icon-theme'],
    recommended: true,
  },
  {
    id: 'openbox-tint2',
    label: 'Openbox + Tint2 + jgmenu',
    description: 'واجهة قابلة للتخصيص الكامل بمظهر Windows 10/11 الحديث وسرعة استجابة عالية.',
    isoMb: 19,
    ramMb: 36,
    packages: ['openbox', 'tint2', 'jgmenu', 'pcmanfm', 'picom'],
    debianPackages: ['openbox', 'tint2', 'jgmenu', 'pcmanfm', 'lxterminal'],
  },
  {
    id: 'xfce-lite',
    label: 'XFCE 4 Lite',
    description: 'بيئة مكتب متكاملة شبيهة بويندوز مع إعدادات شاشة وصوت مدمجة جاهزة.',
    isoMb: 48,
    ramMb: 110,
    packages: ['xfce4', 'xfce4-panel', 'thunar', 'xfce4-whiskermenu-plugin'],
    debianPackages: ['xfce4', 'xfce4-terminal', 'xfce4-whiskermenu-plugin'],
  },
];

export const BROWSERS: IsoOptionItem[] = [
  {
    id: 'falkon',
    label: 'Falkon / Midori (خفيف جداً)',
    description: 'متصفح سريع يدعم التبويبات والمواقع الحديثة واستهلاك ذاكرة منخفض للأجهزة القديمة.',
    isoMb: 68,
    ramMb: 140,
    packages: ['falkon', 'qt6-qtwebengine'],
    debianPackages: ['falkon'],
    recommended: true,
  },
  {
    id: 'firefox-esr',
    label: 'Firefox ESR (دعم ممتد)',
    description: 'توافق كامل مع خدمات الويب، إضافات الأمان، وطباعة PDF مدمجة.',
    isoMb: 108,
    ramMb: 260,
    packages: ['firefox-esr'],
    debianPackages: ['firefox-esr'],
  },
  {
    id: 'chromium-lite',
    label: 'Chromium Lite (أداء الويب الكامل)',
    description: 'يدعم Google Docs و Microsoft 365 Web وجميع تطبيقات PWA بسرعة عالية.',
    isoMb: 142,
    ramMb: 320,
    packages: ['chromium'],
    debianPackages: ['chromium'],
  },
];

export const OFFICE_SUITES: IsoOptionItem[] = [
  {
    id: 'abiword-gnumeric',
    label: 'AbiWord + Gnumeric + Evince',
    description: 'محرر نصوص وجداول حسابية وقارئ PDF أصلية سريعة تدعم docx و xlsx وتعمل دون إنترنت.',
    isoMb: 39,
    ramMb: 45,
    packages: ['abiword', 'gnumeric', 'evince'],
    debianPackages: ['abiword', 'gnumeric', 'evince'],
    recommended: true,
  },
  {
    id: 'web-pwa',
    label: 'مكتب ويب (Word/Excel Online) + قارئ PDF',
    description: 'أصغر حجم ممكن مع الاعتماد على المتصفح لفتح وتحرير مستندات Office السحابية.',
    isoMb: 12,
    ramMb: 20,
    packages: ['mupdf', 'epdfview'],
    debianPackages: ['mupdf'],
  },
  {
    id: 'libreoffice-min',
    label: 'LibreOffice (Writer + Calc فقط)',
    description: 'توافق عالٍ مع ملفات Microsoft Office المعقدة باللغة العربية، لكنه الأثقل حجماً.',
    isoMb: 185,
    ramMb: 240,
    packages: ['libreoffice-writer', 'libreoffice-calc'],
    debianPackages: ['libreoffice-writer', 'libreoffice-calc'],
  },
];

export const EXTRA_MODULES = [
  {
    key: 'includeCups' as const,
    label: 'نظام الطباعة CUPS + IPP Everywhere',
    description: 'تشغيل أغلب طابعات USB والشبكة الحديثة بدون تنزيل تعريفات ضخمة.',
    isoMb: 24,
    ramMb: 18,
    packages: ['cups', 'cups-filters', 'avahi'],
    debianPackages: ['cups', 'cups-filters', 'avahi-daemon', 'system-config-printer'],
  },
  {
    key: 'includeHpDriver' as const,
    label: 'تعريفات HP الخفيفة (HPLIP Core)',
    description: 'دعم طابعات HP LaserJet و DeskJet المكتبية الشائعة.',
    isoMb: 31,
    ramMb: 8,
    packages: ['hplip'],
    debianPackages: ['hplip'],
  },
  {
    key: 'includeEpsonCanon' as const,
    label: 'تعريفات Gutenprint (Canon / Epson / Brother)',
    description: 'مجموعة تعريفات مفتوحة لمعظم الطابعات المنزلية والمكتبية القديمة.',
    isoMb: 29,
    ramMb: 6,
    packages: ['gutenprint', 'gutenprint-cups'],
    debianPackages: ['printer-driver-gutenprint'],
  },
  {
    key: 'includeArabicFonts' as const,
    label: 'الخطوط العربية + لوحة المفاتيح RTL',
    description: 'خطوط Noto Sans Arabic و Cairo مع تبديل سريع بين العربية والإنجليزية.',
    isoMb: 16,
    ramMb: 4,
    packages: ['font-noto-arabic', 'setxkbmap', 'lang'],
    debianPackages: ['fonts-noto-core', 'fonts-hosny-amiri', 'locales'],
  },
  {
    key: 'includeWifiFirmware' as const,
    label: 'تعريفات الشبكة والواي فاي (Intel / Realtek)',
    description: 'تشغيل بطاقات Wi-Fi وكرت الشبكة السلكي في معظم الأجهزة المحمولة والمكتبية.',
    isoMb: 46,
    ramMb: 10,
    packages: ['linux-firmware-intel', 'linux-firmware-rtlwifi', 'networkmanager'],
    debianPackages: ['firmware-iwlwifi', 'firmware-realtek', 'network-manager'],
  },
];

export const DEFAULT_ISO_CONFIG: IsoConfig = {
  baseDistro: 'alpine-64',
  desktopEnv: 'icewm',
  browser: 'chromium-lite',
  officeSuite: 'abiword-gnumeric',
  includeCups: true,
  includeHpDriver: true,
  includeEpsonCanon: false,
  includeArabicFonts: true,
  includeWifiFirmware: true,
  compression: 'xz',
};

export interface IsoCalculation {
  rawIsoMb: number;
  finalIsoMb: number;
  estimatedRamMb: number;
  remainingMb: number;
  isWithinLimit: boolean;
  breakdown: { label: string; mb: number }[];
  packages: string[];
  debianPackages: string[];
}

export function calculateIsoSize(config: IsoConfig): IsoCalculation {
  const base = BASE_DISTROS.find((i) => i.id === config.baseDistro) ?? BASE_DISTROS[0];
  const de = DESKTOP_ENVS.find((i) => i.id === config.desktopEnv) ?? DESKTOP_ENVS[0];
  const browser = BROWSERS.find((i) => i.id === config.browser) ?? BROWSERS[0];
  const office = OFFICE_SUITES.find((i) => i.id === config.officeSuite) ?? OFFICE_SUITES[0];

  const compressionFactor = config.compression === 'xz' ? 1 : 1.09;

  const extrasSelected = EXTRA_MODULES.filter((m) => config[m.key]);
  const extrasTotal = extrasSelected.reduce((sum, item) => sum + item.isoMb, 0);
  const extrasRam = extrasSelected.reduce((sum, item) => sum + item.ramMb, 0);

  const rawIsoMb = base.isoMb + de.isoMb + browser.isoMb + office.isoMb + extrasTotal;
  const finalIsoMb = Math.round(rawIsoMb * compressionFactor);
  const estimatedRamMb = base.ramMb + de.ramMb + browser.ramMb + office.ramMb + extrasRam;

  const breakdown = [
    { label: 'النواة والنظام الأساسي', mb: Math.round(base.isoMb * compressionFactor) },
    { label: 'الواجهة الشبيهة بويندوز', mb: Math.round(de.isoMb * compressionFactor) },
    { label: 'المتصفح', mb: Math.round(browser.isoMb * compressionFactor) },
    { label: 'حزمة الأوفيس والقارئ', mb: Math.round(office.isoMb * compressionFactor) },
    { label: 'الطباعة والخطوط والشبكة', mb: Math.round(extrasTotal * compressionFactor) },
  ];

  const packages = [
    ...base.packages,
    ...de.packages,
    ...browser.packages,
    ...office.packages,
    ...extrasSelected.flatMap((m) => m.packages),
  ];

  const debianPackages = Array.from(
    new Set([
      ...base.debianPackages,
      ...de.debianPackages,
      ...browser.debianPackages,
      ...office.debianPackages,
      ...extrasSelected.flatMap((m) => m.debianPackages),
    ])
  );

  return {
    rawIsoMb,
    finalIsoMb,
    estimatedRamMb,
    remainingMb: ISO_LIMIT_MB - finalIsoMb,
    isWithinLimit: finalIsoMb <= ISO_LIMIT_MB,
    breakdown,
    packages,
    debianPackages,
  };
}

export function generateBuildScript(config: IsoConfig): string {
  const calc = calculateIsoSize(config);
  const compFlag = config.compression === 'xz' ? 'xz -b 1M' : 'zstd -Xcompression-level 19';

  if (config.baseDistro === 'alpine-64') {
    const pkgList = calc.packages.join(' \\\n    ');
    return `#!/usr/bin/env bash
# Wisam OS - Windows-like Lightweight Live ISO Builder (Alpine Linux)
# Estimated Compressed ISO Size: ~${calc.finalIsoMb} MB (Limit: ${ISO_LIMIT_MB} MB)
# Target: Browser + Office + Printing + Arabic RTL Support
# Run on Alpine Linux (or Docker: alpine:latest) with alpine-sdk & mkimage

set -euo pipefail

WORK_DIR="$PWD/wisam-build"
ISO_NAME="wisam-os-lite-x86_64.iso"
mkdir -p "$WORK_DIR/aports-profile"

echo "==> [1/4] Installing Alpine ISO build toolchain..."
apk add --no-cache alpine-sdk alpine-conf syslinux xorriso squashfs-tools grub grub-efi dosfstools mtools

echo "==> [2/4] Writing Wisam OS mkimg profile..."
cat << 'EOF' > "$WORK_DIR/aports-profile/mkimg.wisam.sh"
profile_wisam() {
  profile_standard
  title="Wisam OS Lite"
  desc="Windows-like lightweight desktop under 500MB for web, office and printing"
  profile_abbrev="wisam"
  image_ext="iso"
  arch="x86_64"
  kernel_cmdline="quiet splash"
  squashfs_comp="${config.compression}"
  apks="$apks \\
    ${pkgList}"
  apkovl="genapkovl-wisam.sh"
}
EOF

echo "==> [3/4] Generating Arabic RTL & desktop autostart overlay..."
cat << 'EOF' > "$WORK_DIR/aports-profile/genapkovl-wisam.sh"
#!/bin/sh
# Configures Arabic + English keyboard toggle (Alt+Shift) and enables CUPS printing
set -e
HOSTNAME="\${1:-wisam-pc}"
mkdir -p /etc/X11/xorg.conf.d
cat << 'XKB' > /etc/X11/xorg.conf.d/00-keyboard.conf
Section "InputClass"
  Identifier "system-keyboard"
  MatchIsKeyboard "on"
  Option "XkbLayout" "us,ara"
  Option "XkbOptions" "grp:alt_shift_toggle"
EndSection
XKB
${config.includeCups ? 'rc-update add cupsd default || true' : '# CUPS disabled'}
${config.includeWifiFirmware ? 'rc-update add networkmanager default || true' : '# NetworkManager disabled'}
EOF
chmod +x "$WORK_DIR/aports-profile/genapkovl-wisam.sh"

echo "==> [4/4] Building bootable SquashFS (${compFlag}) ISO image..."
echo "Tip: Run inside Alpine aports/scripts directory:"
echo "  cp $WORK_DIR/aports-profile/* ~/aports/scripts/"
echo "  sh ~/aports/scripts/mkimage.sh --tag edge --outdir $WORK_DIR/out --arch x86_64 --repository https://dl-cdn.alpinelinux.org/alpine/edge/main --repository https://dl-cdn.alpinelinux.org/alpine/edge/community --profile wisam"
echo "Done. Copy the resulting $ISO_NAME to a Ventoy or Rufus USB drive."
`;
  }

  // Debian Live Build script
  const pkgList = calc.debianPackages.join(' ');
  const lbComp = config.compression === 'xz' ? 'xz' : 'gzip';
  return `#!/usr/bin/env bash
# Wisam OS - Windows-like Lightweight Live ISO Builder (Debian Minimal)
# Estimated Compressed ISO Size: ~${calc.finalIsoMb} MB (Limit: ${ISO_LIMIT_MB} MB)
# Target: Browser + Office + Printing + Arabic RTL Support
# Run on Debian/Ubuntu or WSL2 with live-build installed

set -euo pipefail

WORK_DIR="$PWD/wisam-debian-live"
mkdir -p "$WORK_DIR"
cd "$WORK_DIR"

echo "==> [1/4] Installing live-build and squashfs tools..."
sudo apt-get update
sudo apt-get install -y live-build squashfs-tools xorriso

echo "==> [2/4] Initializing minimal Debian Live configuration..."
lb config \\
  --architectures amd64 \\
  --distribution bookworm \\
  --debian-installer none \\
  --archive-areas "main non-free-firmware" \\
  --binary-images iso-hybrid \\
  --bootappend-live "boot=live components locales=ar_SA.UTF-8 keyboard-layouts=us,ara keyboard-options=grp:alt_shift_toggle" \\
  --compression ${lbComp}

echo "==> [3/4] Writing selected lightweight package list..."
mkdir -p config/package-lists
echo "${pkgList}" > config/package-lists/wisam.list.chroot

echo "==> [4/4] Building bootable hybrid ISO (supports UEFI & Legacy BIOS)..."
sudo lb build

echo "Build complete. Look for live-image-amd64.hybrid.iso in $WORK_DIR"
`;
}

export function generateGitHubWorkflow(config: IsoConfig): string {
  const calc = calculateIsoSize(config);
  const debPkgs = calc.debianPackages.map((p) => `              ${p}`).join(' \\\n');
  const sqComp = config.compression === 'xz' ? '-comp xz -b 1M -Xbcj x86' : '-comp gzip';
  const sessionCmd =
    config.desktopEnv === 'xfce-lite'
      ? '          exec startxfce4'
      : config.desktopEnv === 'openbox-tint2'
        ? '          tint2 &\n          exec openbox-session'
        : '          exec icewm-session';

  return `name: Build WISAM OS ISO

on:
  workflow_dispatch:
  push:
    paths:
      - '.github/workflows/build-wisam-iso.yml'

permissions:
  contents: read

jobs:
  build-iso:
    runs-on: ubuntu-latest
    timeout-minutes: 45

    steps:
      - name: Install build tools (no live-build)
        run: |
          sudo apt-get update
          sudo apt-get install -y \\
            debootstrap \\
            squashfs-tools \\
            grub-pc-bin \\
            grub-efi-amd64-bin \\
            grub-common \\
            xorriso \\
            mtools \\
            dosfstools

      - name: Bootstrap minimal Debian Bookworm
        run: |
          mkdir -p "$PWD/work/iso/live" "$PWD/work/iso/boot/grub" "$PWD/work/iso/.disk"
          echo "Wisam OS Lite amd64" > "$PWD/work/iso/.disk/info"
          sudo debootstrap --arch=amd64 --variant=minbase bookworm "$PWD/work/chroot" http://deb.debian.org/debian

      - name: Configure and install Wisam OS packages
        run: |
          CHROOT="$PWD/work/chroot"

          cleanup() {
            sudo umount -lf "$CHROOT/dev/pts" 2>/dev/null || true
            sudo umount -lf "$CHROOT/dev" 2>/dev/null || true
            sudo umount -lf "$CHROOT/proc" 2>/dev/null || true
            sudo umount -lf "$CHROOT/sys" 2>/dev/null || true
          }
          trap cleanup EXIT

          sudo tee "$CHROOT/etc/apt/sources.list" > /dev/null << 'EOF'
          deb http://deb.debian.org/debian bookworm main contrib non-free-firmware
          deb http://deb.debian.org/debian bookworm-updates main contrib non-free-firmware
          deb http://security.debian.org/debian-security bookworm-security main contrib non-free-firmware
          EOF

          echo "wisam" | sudo tee "$CHROOT/etc/hostname" > /dev/null
          sudo rm -f "$CHROOT/etc/resolv.conf"
          sudo cp -L /etc/resolv.conf "$CHROOT/etc/resolv.conf"

          sudo mount --bind /dev "$CHROOT/dev"
          sudo mount --bind /dev/pts "$CHROOT/dev/pts"
          sudo mount -t proc proc "$CHROOT/proc"
          sudo mount -t sysfs sys "$CHROOT/sys"

          sudo chroot "$CHROOT" env DEBIAN_FRONTEND=noninteractive bash -euo pipefail -c '
            apt-get update
            apt-get install -y --no-install-recommends \\
              initramfs-tools \\
              squashfs-tools \\
              dosfstools \\
              busybox \\
${debPkgs}

            # Force essential USB, CD-ROM, ISO9660, SquashFS & Overlay modules inside initrd
            sed -i "s/^MODULES=.*/MODULES=most/" /etc/initramfs-tools/initramfs.conf
            cat << "MODS" >> /etc/initramfs-tools/modules
          overlay
          squashfs
          isofs
          loop
          sr_mod
          cdrom
          sd_mod
          usbcore
          usb_storage
          uas
          ehci_hcd
          ehci_pci
          ohci_hcd
          ohci_pci
          uhci_hcd
          xhci_hcd
          xhci_pci
          hid
          hid_generic
          usbhid
          vfat
          fat
          nls_cp437
          nls_iso8859_1
          MODS

            update-initramfs -u -k all

            if [ -f /etc/locale.gen ]; then
              sed -i "s/^# *ar_SA.UTF-8/ar_SA.UTF-8/" /etc/locale.gen
              sed -i "s/^# *en_US.UTF-8/en_US.UTF-8/" /etc/locale.gen
              command -v locale-gen >/dev/null 2>&1 && locale-gen || true
            fi

            ${config.includeCups ? 'systemctl enable cups || true' : '# CUPS skipped'}
            ${config.includeWifiFirmware ? 'systemctl enable NetworkManager || true' : '# NetworkManager skipped'}

            mkdir -p /etc/skel
            cat << "XINIT" > /etc/skel/.xinitrc
          #!/bin/sh
          command -v setxkbmap >/dev/null 2>&1 && setxkbmap -layout us,ara -option grp:alt_shift_toggle &
${sessionCmd}
          XINIT
            chmod +x /etc/skel/.xinitrc

            cat << "BPROF" > /etc/skel/.bash_profile
          if [ -z "\${DISPLAY:-}" ] && [ "$(tty)" = "/dev/tty1" ]; then
            exec startx
          fi
          BPROF

            apt-get clean
            rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*
          '

          cleanup
          trap - EXIT

      - name: Build SquashFS and hybrid UEFI/BIOS ISO
        run: |
          CHROOT="$PWD/work/chroot"
          ISO_DIR="$PWD/work/iso"

          VMLINUZ=$(ls -1 "$CHROOT"/boot/vmlinuz-* | sort -V | tail -n 1)
          INITRD=$(ls -1 "$CHROOT"/boot/initrd.img-* | sort -V | tail -n 1)
          sudo cp "$VMLINUZ" "$ISO_DIR/live/vmlinuz"
          sudo cp "$INITRD" "$ISO_DIR/live/initrd"

          sudo mksquashfs "$CHROOT" "$ISO_DIR/live/filesystem.squashfs" \\
            ${sqComp} -noappend -e boot

          cat << 'GRUB' > "$ISO_DIR/boot/grub/grub.cfg"
          set default=0
          set timeout=5

          menuentry "Wisam OS Lite (Live)" {
            linux /live/vmlinuz boot=live components union=overlay rootdelay=8 quiet hostname=wisam locales=ar_SA.UTF-8 keyboard-layouts=us,ara keyboard-options=grp:alt_shift_toggle
            initrd /live/initrd
          }

          menuentry "Wisam OS Lite (Safe Graphics / Slow USB)" {
            linux /live/vmlinuz boot=live components union=overlay rootdelay=15 nomodeset hostname=wisam
            initrd /live/initrd
          }
          GRUB

          sudo grub-mkrescue -o "$PWD/wisam-os-amd64.iso" "$ISO_DIR"
          SIZE_HR=$(du -h "$PWD/wisam-os-amd64.iso" | cut -f1)
          SIZE_MB=$(du -m "$PWD/wisam-os-amd64.iso" | cut -f1)
          echo "### Wisam OS ISO Built Successfully" >> "$GITHUB_STEP_SUMMARY"
          echo "- File: \`wisam-os-amd64.iso\`" >> "$GITHUB_STEP_SUMMARY"
          echo "- Actual size: **$SIZE_HR** (\${SIZE_MB} MB)" >> "$GITHUB_STEP_SUMMARY"
          echo "- Estimated target: ~${calc.finalIsoMb} MB" >> "$GITHUB_STEP_SUMMARY"

      - name: Upload Wisam OS ISO Artifact
        uses: actions/upload-artifact@v4
        with:
          name: wisam-os-amd64-iso
          path: wisam-os-amd64.iso
          if-no-files-found: error
          retention-days: 14
`;
}
