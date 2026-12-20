import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import { useIsMobile } from "@/hooks/use-mobile";

interface ResponsiveSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;

/** A centred modal on larger screens and a draggable bottom sheet on phones. */
export function ResponsiveSheet({ open, onOpenChange, title, description, children, footer }: ResponsiveSheetProps) {
  const isMobile = useIsMobile();
  const dragControls = useDragControls();

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-navy/35"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </Dialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
              <Dialog.Content asChild forceMount {...(description ? {} : { "aria-describedby": undefined })}>
                <motion.div
                  className="pointer-events-auto flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-card shadow-float outline-hidden md:max-h-[85dvh] md:max-w-xl md:rounded-[2rem]"
                  initial={isMobile ? { y: "100%" } : { opacity: 0, scale: 0.94, y: 16 }}
                  animate={isMobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
                  exit={isMobile ? { y: "100%" } : { opacity: 0, scale: 0.96, y: 8 }}
                  transition={
                    isMobile ? { type: "spring", stiffness: 340, damping: 34 } : { duration: 0.24, ease }
                  }
                  drag={isMobile ? "y" : false}
                  dragControls={dragControls}
                  dragListener={false}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0, bottom: 0.6 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 110 || info.velocity.y > 600) onOpenChange(false);
                  }}
                >
                  <div className="bg-ombre-soft relative shrink-0 px-5 pt-3 pb-4 sm:px-7 md:pt-6">
                    <div
                      className="mx-auto mb-3 h-1.5 w-12 cursor-grab touch-none rounded-full bg-royal/30 active:cursor-grabbing md:hidden"
                      onPointerDown={(event) => dragControls.start(event)}
                      aria-hidden="true"
                    />
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <Dialog.Title className="font-display text-xl leading-tight font-bold text-navy sm:text-2xl">
                          {title}
                        </Dialog.Title>
                        {description && (
                          <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                            {description}
                          </Dialog.Description>
                        )}
                      </div>
                      <Dialog.Close
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card/80 text-navy transition-colors hover:bg-card"
                        aria-label="Close"
                      >
                        <X className="size-5" aria-hidden="true" />
                      </Dialog.Close>
                    </div>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">{children}</div>
                  {footer && (
                    <div className="shrink-0 border-t border-border bg-card px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-7">
                      {footer}
                    </div>
                  )}
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
