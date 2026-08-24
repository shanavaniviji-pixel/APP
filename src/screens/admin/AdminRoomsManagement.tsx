import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Room } from '../../types';
import { hotelRepository } from '../../services/api';
import {
  BedDouble,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Star,
  Sparkles,
  DollarSign,
} from 'lucide-react';

export const AdminRoomsManagement: React.FC = () => {
  const { rooms, refreshData, showToast } = useApp();

  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [category, setCategory] = useState<any>('Deluxe King Room');
  const [pricePerNight, setPricePerNight] = useState(12500);
  const [sizeSqFt, setSizeSqFt] = useState(480);
  const [floor, setFloor] = useState(2);
  const [viewType, setViewType] = useState('Ocean View');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const openAddModal = () => {
    setTitle('');
    setRoomNumber(String(rooms.length + 101));
    setCategory('Deluxe King Room');
    setPricePerNight(12500);
    setSizeSqFt(500);
    setFloor(3);
    setViewType('Ocean & Pool View');
    setAdults(2);
    setChildren(1);
    setDescription('Lavish suite with private balcony, Italian marble bath and ocean breeze.');
    setImageUrl('https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&auto=format&fit=crop&q=80');
    setIsAddingNew(true);
    setEditingRoom(null);
  };

  const openEditModal = (r: Room) => {
    setEditingRoom(r);
    setTitle(r.title);
    setRoomNumber(r.roomNumber);
    setCategory(r.category);
    setPricePerNight(r.pricePerNight);
    setSizeSqFt(r.sizeSqFt);
    setFloor(r.floor);
    setViewType(r.viewType);
    setAdults(r.capacity.adults);
    setChildren(r.capacity.children);
    setDescription(r.description);
    setImageUrl(r.images[0] || '');
    setIsAddingNew(false);
  };

  const handleSaveRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const roomPayload = {
        title,
        roomNumber,
        category,
        pricePerNight,
        sizeSqFt,
        floor,
        bedType: '1 King Bed',
        viewType,
        capacity: { adults, children },
        description,
        amenities: ['Wi-Fi 6', 'Mini Bar', 'Ocean Balcony', 'Ayurvedic Spa Bath', 'Smart TV'],
        images: [imageUrl],
      };

      if (editingRoom) {
        await hotelRepository.updateRoom(editingRoom.id, roomPayload);
        showToast(`Suite #${roomNumber} updated successfully!`, 'success');
      } else {
        await hotelRepository.createRoom(roomPayload);
        showToast(`New Suite #${roomNumber} added to inventory!`, 'success');
      }

      await refreshData();
      setIsAddingNew(false);
      setEditingRoom(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to save room', 'error');
    }
  };

  const handleDeleteRoom = async (roomId: string, rNum: string) => {
    if (confirm(`Are you sure you want to delete Suite #${rNum}?`)) {
      try {
        await hotelRepository.deleteRoom(roomId);
        await refreshData();
        showToast(`Suite #${rNum} deleted from resort catalog.`, 'info');
      } catch (err: any) {
        showToast(err.message || 'Failed to delete room', 'error');
      }
    }
  };

  return (
    <div className="flex-1 pb-20 p-4 space-y-4 animate-in fade-in duration-300">
      {/* Header & Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
            Resort Inventory Catalog
          </h2>
          <p className="text-xs text-stone-500">
            {rooms.length} Suites configured in resort
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="px-3.5 py-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Suite</span>
        </button>
      </div>

      {/* Inventory List */}
      <div className="space-y-3">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="p-3.5 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xs space-y-2.5"
          >
            <div className="flex items-start gap-3">
              <img
                src={room.images[0]}
                alt={room.title}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xs text-stone-900 dark:text-stone-100">
                    Suite #{room.roomNumber} - {room.title}
                  </h3>
                  <span className="font-extrabold text-xs text-amber-600">
                    ₹{room.pricePerNight.toLocaleString('en-IN')}/nt
                  </span>
                </div>
                <p className="text-[11px] text-stone-500">
                  {room.category} • Floor {room.floor} • {room.sizeSqFt} sq.ft
                </p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-stone-400">
                  <span>Max {room.capacity.adults}A+{room.capacity.children}C</span>
                  <span>•</span>
                  <span className="capitalize">{room.status}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
              <button
                onClick={() => openEditModal(room)}
                className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-800 dark:text-stone-200 text-xs font-semibold flex items-center gap-1"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit Suite</span>
              </button>
              <button
                onClick={() => handleDeleteRoom(room.id, room.roomNumber)}
                className="px-3 py-1.5 rounded-xl border border-rose-300 dark:border-rose-900 text-rose-600 text-xs font-semibold flex items-center gap-1 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {(isAddingNew || editingRoom) && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveRoom}
            className="w-full max-w-lg bg-white dark:bg-stone-900 rounded-3xl p-5 shadow-2xl space-y-4 border border-stone-200 dark:border-stone-800 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-6"
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 dark:border-stone-800">
              <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                {editingRoom ? `Edit Suite #${editingRoom.roomNumber}` : 'Add New Resort Suite'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAddingNew(false);
                  setEditingRoom(null);
                }}
                className="p-1 rounded-full text-stone-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Suite Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Room Number
                  </label>
                  <input
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold"
                  >
                    <option value="Deluxe King Room">Deluxe King Room</option>
                    <option value="Ocean View Villa">Ocean View Villa</option>
                    <option value="Executive Club Suite">Executive Club Suite</option>
                    <option value="Presidential Luxury Suite">Presidential Luxury Suite</option>
                    <option value="Garden Cottage">Garden Cottage</option>
                    <option value="Family Suite">Family Suite</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Price per Night (₹)
                  </label>
                  <input
                    type="number"
                    value={pricePerNight}
                    onChange={(e) => setPricePerNight(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Size (sq.ft)
                  </label>
                  <input
                    type="number"
                    value={sizeSqFt}
                    onChange={(e) => setSizeSqFt(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Floor
                  </label>
                  <input
                    type="number"
                    value={floor}
                    onChange={(e) => setFloor(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                    Adults Max
                  </label>
                  <input
                    type="number"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition-all"
            >
              {editingRoom ? 'Save Changes' : 'Publish Suite to Catalog'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
