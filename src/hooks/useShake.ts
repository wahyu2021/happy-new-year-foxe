import { useEffect, useState, useRef } from 'react';

type ShakeCallback = () => void;

export const useShake = (onShake: ShakeCallback, threshold = 15) => {
  // State permission (khusus iOS 13+)
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [needsPermission, setNeedsPermission] = useState(false);

  // Refs untuk tracking motion
  const lastShakeTimeRef = useRef(0);
  const shakeCountRef = useRef(0);
  const progressTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Fungsi Request Permission (Wajib dipanggil lewat user interaction/tombol)
  const requestPermission = async () => {
    try {
      // @ts-expect-error - iOS specific API
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        // @ts-expect-error - iOS specific API
        const permission = await DeviceMotionEvent.requestPermission();
        if (permission === 'granted') {
          setPermissionGranted(true);
        } else {
          console.warn('Shake permission denied');
        }
      } else {
        // Non-iOS devices (Android/Desktop)
        setPermissionGranted(true);
      }
    } catch (error) {
      console.error("Shake permission error:", error);
    }
  };

  // Cek apakah butuh izin saat mount
  useEffect(() => {
    const checkPermissionNeeded = () => {
        // @ts-expect-error - iOS specific API check
        if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
            setNeedsPermission(true);
        } else {
            setPermissionGranted(true); // Android/Desktop langsung granted
        }
    };
    checkPermissionNeeded();
  }, []);

  // Event Listener
  useEffect(() => {
    if (!permissionGranted) return;

    const handleMotion = (event: DeviceMotionEvent) => {
      let acc = event.acceleration;
      let usingGravity = false;

      // Fallback untuk Android murah/lama yang null di acceleration
      if (!acc || (acc.x === null && acc.y === null)) {
        acc = event.accelerationIncludingGravity;
        usingGravity = true;
      }

      if (!acc) return;

      const x = acc.x || 0;
      const y = acc.y || 0;
      const z = acc.z || 0;

      // Hitung intensitas guncangan
      const currentIntensity = Math.sqrt(x * x + y * y + z * z);
      
      // Threshold beda jika pakai gravity (karena gravity sendiri ~9.8)
      const shakeThreshold = usingGravity ? 25 : threshold;

      if (currentIntensity > shakeThreshold) {
        const now = Date.now();
        
        // Debounce 400ms agar 1 goyangan tidak terhitung berkali-kali
        if (now - lastShakeTimeRef.current > 400) {
          lastShakeTimeRef.current = now;
          shakeCountRef.current += 1;
          
          // Reset counter jika user berhenti goyang selama 1.5 detik
          if (progressTimeoutRef.current) clearTimeout(progressTimeoutRef.current);
          progressTimeoutRef.current = setTimeout(() => {
            shakeCountRef.current = 0;
          }, 1500);

          // Trigger jika sudah goyang 2 kali berturut-turut (agar tidak false positive)
          if (shakeCountRef.current >= 2) {
            onShake();
            shakeCountRef.current = 0; // Reset setelah trigger
          }
        }
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [permissionGranted, onShake, threshold]);

  return { requestPermission, needsPermission, permissionGranted };
};
