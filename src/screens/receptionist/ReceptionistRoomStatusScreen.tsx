import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room, RoomStatus } from '../../types';
import { hotelRepository } from '../../services/api';
import {
  DoorOpen,
  Sparkles,
  CheckCircle2,
  Wrench,
  User,
  Filter,
  RefreshCw,
} from 'lucide-react';

export const ReceptionistRoomStatusScreen: React.FC = () => {
  const { rooms, refreshData, showToast } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filteredRooms = rooms.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    return true;
  });

  const handleUpdateStatus = async (roomId: string, newStatus: RoomStatus) => {
    setUpdatingId(roomId);
    try {
      await hotelRepository.updateRoomStatus(roomId, newStatus);
      await refreshData();
      showToast(`Room #${rooms.find((r) => r.id === roomId)?.roomNumber} status updated to ${newStatus.toUpperCase()}`, 'success');
      setSelectedRoom(null);
    } catch (e: any) {
      showToast(e.message || 'Failed to update status', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusColor = (status: RoomStatus) => {
    switch (status) {
      case 'available':
        return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40';
      case 'occupied':
        return 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/40';
      case 'cleaning':
        return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40';
      case 'maintenance':
        return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40';
      default:
        return 'bg-stone-200 text-stone-700 border-stone-300';
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Top Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1">
        {['all', 'available', 'occupied', 'cleaning', 'maintenance'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap capitalize ${
              statusFilter === st
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800'
            }`}
          >
            {st} ({st === 'all' ? rooms.length : rooms.filter((r) => r.status === st).length})
          </button>
        ))}
      </div>

      {/* Grid of Rooms */}
      <div className="grid grid-cols-2 gap-3">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            onClick={() => setSelectedRoom(room)}
            className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xs hover:border-amber-500 transition-all cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                Suite #{room.roomNumber}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${getStatusColor(
                  room.status
                )}`}
              >
                {room.status}
              </span>
            </div>

            <p className="text-[11px] text-stone-500 line-clamp-1 font-medium">
              {room.category}
            </p>

            <div className="flex items-center justify-between text-[10px] text-stone-400 pt-1 border-t border-stone-100 dark:border-stone-800">
              <span>Floor {room.floor}</span>
              <span>₹{room.pricePerNight.toLocaleString('en-IN')}/nt</span>
            </div>
          </div>
        ))}
      </div>

      {/* Room Status Action Drawer */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-stone-900 rounded-3xl p-5 shadow-2xl space-y-4 border border-stone-200 dark:border-stone-800 animate-in slide-in-from-bottom-6">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 dark:border-stone-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">
                  Update Housekeeping / Occupancy
                </span>
                <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                  Suite #{selectedRoom.roomNumber} ({selectedRoom.title})
                </h3>
              </div>
              <button
                onClick={() => setSelectedRoom(null)}
                className="p-1 rounded-full text-stone-400"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['available', 'occupied', 'cleaning', 'maintenance'] as RoomStatus[]).map((st) => (
                <button
                  key={st}
                  onClick={() => handleUpdateStatus(selectedRoom.id, st)}
                  disabled={updatingId === selectedRoom.id}
                  className={`p-3 rounded-2xl border text-center font-bold text-xs capitalize transition-all ${
                    selectedRoom.status === st
                      ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                      : 'bg-stone-50 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700'
                  }`}
                >
                  Mark as {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
