import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ImageModal from '@/components/ImageModal';

describe('ImageModal', () => {
  it('renders accessible dialog with caption, counter, zoom and navigation', () => {
    const onClose = vi.fn();
    const onNext = vi.fn();
    const onPrev = vi.fn();

    render(
      <ImageModal
        isOpen={true}
        image={{ src: '/images/test.webp', alt: 'Photo test', caption: 'Souvenir de famille' }}
        currentIndex={1}
        total={3}
        onClose={onClose}
        onNext={onNext}
        onPrev={onPrev}
      />
    );

    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Souvenir de famille')).toBeInTheDocument();
    expect(screen.getByText('2 / 3')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Image suivante'));
    expect(onNext).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByLabelText('Image précédente'));
    expect(onPrev).toHaveBeenCalledTimes(1);

    const zoomBtn = screen.getByLabelText("Zoomer sur l'image");
    fireEvent.click(zoomBtn);
    expect(screen.getByLabelText("Réduire l'image")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
