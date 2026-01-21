# AETHER: Cinematic Shimmer Reverb Engine

Aether is a high-fidelity ambient reverb processor built with the **Web Audio API**. It utilizes a synthetic convolution engine paired with a recursive feedback loop to create evolving, ethereal "shimmer" textures typically found in high-end boutique hardware.

## 🛠 DSP Architecture

- **Synthetic Impulse Response (IR) Generation:** Instead of relying on static samples, Aether mathematically generates a "Hall" impulse using white noise mapped to an exponential decay function: $y(t) = n(t) \cdot e^{-kt}$.
- **Recursive Shimmer Feedback:** Implements a "Wet-to-Wet" routing architecture. The reverb tail is filtered and fed back into the convolution input, creating a self-sustaining harmonic wash.
- **Spectral Tone Shaping:** Features a 12dB/octave Biquad Low-Pass filter within the feedback path to simulate the high-frequency absorption of "heavenly" acoustic spaces.
- **Parallel Dry/Wet Processing:** Ensures phase-coherent blending between the original transient material and the generated ambient cloud.

## 🚀 Key Features

- **Infinite Decay Simulation:** Adjustable feedback gain that allows the reverb to reach near-infinite sustain without digital clipping.
- **Dynamic Tone Control:** Real-time manipulation of the shimmer "brightness" via a calibrated frequency sweep.
- **Zero-Asset Footprint:** All reverb characteristics are computed at runtime, requiring no external IR `.wav` files.

## 🧠 Concepts Explored

- Mathematical Impulse Synthesis
- Recursive Signal Processing
- Exponential Decay Curves
- Ambient Sound Design Theory

![preview img](/SHIMMER-LAB-Ethereal-Reverb.png)
