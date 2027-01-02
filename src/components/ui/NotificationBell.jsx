import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  CheckCircle,
  FlagCheckered,
  PaperPlaneTilt,
  UserCheck,
  X,
} from '@phosphor-icons/react';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from '../../lib/notifications.js';

const TYPE_META = {
  application_received: { Icon: PaperPlaneTilt, tone: 'bg-sky-100 text-sky-700' },
  application_accepted: { Icon: UserCheck, tone: 'bg-emerald-100 text-emerald-700' },
  application_rejected: { Icon: X, tone: 'bg-red-100 text-red-700' },
  milestone_submitted: { Icon: FlagCheckered, tone: 'bg-amber-100 text-amber-800' },
  milestone_approved: { Icon: CheckCircle, tone: 'bg-emerald-100 text-emerald-700' },
  project_completed: { Icon: CheckCircle, tone: 'bg-emerald-100 text-emerald-800' },
};

function formatRelativeTime(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

function NotificationBell() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const { data, isLoading, refetch } = useNotifications(true);
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const items = data?.notifications ?? [];
  const unreadCount = data?.unreadCount ?? 0;
  const visibleItems = filter === 'unread' ? items.filter((n) => !n.isRead) : items;

  useEffect(() => {
    if (!open) return;
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelect = (notification) => {
    if (!notification.isRead) {
      markRead.mutate(notification.id);
    }
    setOpen(false);
    if (notification.link) {
      navigate(notification.link);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          refetch();
        }}
        aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="relative p-2 rounded-lg text-slate-700 hover:text-[#131B2B] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
      >
        <Bell className="w-5 h-5" weight={unreadCount > 0 ? 'fill' : 'regular'} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2F4A63] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Notifications"
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-[#131B2B]/30 transition-opacity motion-reduce:transition-none"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Right Slide-Over Panel */}
            <section className="relative z-10 w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#131B2B]">
                    Notifications
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                    {unreadCount > 0
                      ? `${unreadCount} unread ${unreadCount === 1 ? 'update' : 'updates'}`
                      : 'You are all caught up'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      disabled={markAllRead.isPending}
                      onClick={() => markAllRead.mutate()}
                      className="px-3 py-1.5 text-xs font-medium text-[#2F4A63] border border-slate-200 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close notifications"
                    className="p-2 rounded-lg text-slate-600 hover:text-[#131B2B] hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="px-6 border-b border-slate-200 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                    filter === 'all'
                      ? 'border-[#2F4A63] text-[#131B2B]'
                      : 'border-transparent text-slate-600 hover:text-[#131B2B]'
                  }`}
                >
                  All ({items.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('unread')}
                  className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                    filter === 'unread'
                      ? 'border-[#2F4A63] text-[#131B2B]'
                      : 'border-transparent text-slate-600 hover:text-[#131B2B]'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto">
                {isLoading ? (
                  <div className="p-6 space-y-4">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="h-16 rounded-lg bg-slate-100" />
                    ))}
                  </div>
                ) : visibleItems.length === 0 ? (
                  <div className="px-6 py-20 text-center">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">
                      <Bell className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#131B2B]">
                      {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto leading-relaxed">
                      {filter === 'unread'
                        ? 'Switch to All to see earlier updates on your projects and milestones.'
                        : 'When someone applies, accepts an offer, or updates a milestone, it will show up here.'}
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {visibleItems.map((item) => {
                      const meta = TYPE_META[item.type] || {
                        Icon: Bell,
                        tone: 'bg-slate-100 text-slate-700',
                      };
                      const IconComponent = meta.Icon;

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelect(item)}
                            className={`relative w-full text-left px-6 py-4 hover:bg-slate-50 transition-colors flex items-start gap-3.5 ${
                              !item.isRead ? 'bg-[#F7FAFB]' : 'bg-white'
                            }`}
                          >
                            {!item.isRead && (
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-0 bottom-0 w-1 bg-[#2F4A63]"
                              />
                            )}
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${meta.tone}`}
                            >
                              <IconComponent className="w-4 h-4" />
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-3">
                                <span className="text-sm font-semibold text-[#131B2B] leading-snug">
                                  {item.title}
                                </span>
                                <span className="text-xs text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                                  {formatRelativeTime(item.createdAt)}
                                </span>
                              </div>
                              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                                {item.message}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}

export default NotificationBell;
