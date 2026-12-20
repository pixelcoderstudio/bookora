import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Heart,
  Settings,
  Plus,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { BOOK_CATEGORIES } from '../data/books';
import { BookCategory } from '../types';

export const AccountPage: React.FC = () => {
  const {
    profile,
    updateProfile,
    orders,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    wishlist,
    resetDemoData,
  } = useStore();

  const [tab, setTab] = useState<'profile' | 'orders' | 'addresses' | 'wishlist' | 'preferences'>('profile');

  // Edit profile state
  const [name, setName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [goal, setGoal] = useState(profile.readingGoal);

  // Add address state
  const [newLabel, setNewLabel] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newZip, setNewZip] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ fullName: name, email, phone, readingGoal: Number(goal) || 20 });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newStreet.trim() || !newCity.trim()) return;
    addAddress({
      label: newLabel.trim(),
      fullName: profile.fullName,
      street: newStreet.trim(),
      city: newCity.trim(),
      state: '',
      postalCode: newZip.trim() || '00000',
      country: 'United States',
    });
    setNewLabel('');
    setNewStreet('');
    setNewCity('');
    setNewZip('');
  };

  const toggleGenrePref = (genre: BookCategory) => {
    const exists = profile.favoriteGenres.includes(genre);
    const updated = exists
      ? profile.favoriteGenres.filter((g) => g !== genre)
      : [...profile.favoriteGenres, genre];
    updateProfile({ favoriteGenres: updated });
  };

  const savedBooks = wishlist.map((id) => getBookById(id)).filter(Boolean);

  return (
    <div className="min-h-[75vh] pb-24">
      <section className="border-b border-[#24211F]/8 bg-white py-14">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-10">
          <div>
            <span className="rounded-full bg-[#E9B94F]/35 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#24211F]">
              Frontend Demonstration Account · No Real Auth
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#24211F]">
              Welcome back, {profile.fullName.split(' ')[0]}
            </h1>
            <p className="mt-1 font-sans text-sm text-[#24211F]/60">
              Member since {profile.memberSince} · Annual reading goal: {profile.booksReadThisYear}/
              {profile.readingGoal} books
            </p>
          </div>
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#24211F]/16 px-4 py-2 font-sans text-xs font-semibold text-[#24211F]/70 hover:bg-[#FAF7F0] hover:text-[#24211F]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 pt-10 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <nav className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
              {[
                { id: 'profile', label: 'Profile', icon: User },
                { id: 'orders', label: `Order History (${orders.length})`, icon: Package },
                { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
                { id: 'wishlist', label: `Wishlist (${wishlist.length})`, icon: Heart },
                { id: 'preferences', label: 'Preferences', icon: Settings },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id as any)}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left font-sans text-sm font-medium transition-colors ${
                    tab === id
                      ? 'bg-[#254D3D] text-white'
                      : 'bg-white text-[#24211F]/75 hover:bg-[#24211F]/6'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Tab Panel */}
          <div className="rounded-3xl border border-[#24211F]/10 bg-white p-6 sm:p-9 lg:col-span-9">
            {tab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="max-w-xl">
                <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                  Profile Information
                </h2>
                <p className="mt-1 font-sans text-xs text-[#24211F]/55">
                  All edits persist strictly in browser localStorage.
                </p>

                <div className="mt-6 flex flex-col gap-4 font-sans text-sm">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                      Full Name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                      Phone
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#24211F]/70">
                      Annual Reading Goal (books)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={goal}
                      onChange={(e) => setGoal(Number(e.target.value))}
                      className="w-32 rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-3"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 w-fit rounded-full bg-[#24211F] px-7 py-3 font-sans text-sm font-semibold text-white hover:bg-[#254D3D]"
                  >
                    Save Profile
                  </button>
                </div>
              </form>
            )}

            {tab === 'orders' && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                  Demo Order History
                </h2>
                <div className="mt-6 flex flex-col gap-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-[#24211F]/10 bg-[#FAF7F0]/60 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#24211F]/10 pb-3">
                        <div>
                          <p className="font-serif text-lg font-semibold text-[#24211F]">
                            Order #{order.id}
                          </p>
                          <p className="font-sans text-xs text-[#24211F]/55">{order.date}</p>
                        </div>
                        <span className="rounded-full bg-[#254D3D]/12 px-3 py-1 font-sans text-xs font-semibold text-[#254D3D]">
                          {order.status}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 font-sans text-xs">
                        {order.items.map((item) => (
                          <div key={`${order.id}-${item.bookId}-${item.format}`} className="flex justify-between">
                            <span>
                              <strong>{item.title}</strong> ({item.format}) × {item.quantity}
                            </span>
                            <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#24211F]/10 pt-3 font-sans text-sm">
                        <span className="text-xs text-[#24211F]/55">{order.deliveryMethod}</span>
                        <span className="font-serif text-lg font-bold text-[#24211F]">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'addresses' && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                  Saved Addresses
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#24211F]/12 bg-[#FAF7F0]/60 p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <p className="font-sans text-sm font-bold text-[#24211F]">
                            {addr.label}
                          </p>
                          {addr.isDefault && (
                            <span className="rounded-full bg-[#E9B94F]/40 px-2 py-0.5 font-sans text-[10px] font-bold">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-2 font-sans text-xs leading-relaxed text-[#24211F]/70">
                          {addr.street}
                          <br />
                          {addr.city}, {addr.state} {addr.postalCode}
                          <br />
                          {addr.country}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-3 font-sans text-xs">
                        {!addr.isDefault && (
                          <button
                            onClick={() => setDefaultAddress(addr.id)}
                            className="font-semibold text-[#254D3D] hover:underline"
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          onClick={() => removeAddress(addr.id)}
                          className="ml-auto text-[#F07862] hover:underline"
                        >
                          <Trash2 className="inline h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddAddress}
                  className="mt-8 rounded-2xl border border-[#24211F]/10 bg-white p-5"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#24211F]">
                    Add New Address (Demo)
                  </h3>
                  <div className="mt-4 grid gap-3 font-sans text-sm sm:grid-cols-2">
                    <input
                      placeholder="Label (e.g., Cottage)"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      className="rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-2.5"
                    />
                    <input
                      placeholder="Street Address"
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      className="rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-2.5"
                    />
                    <input
                      placeholder="City"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-2.5"
                    />
                    <input
                      placeholder="Postal Code"
                      value={newZip}
                      onChange={(e) => setNewZip(e.target.value)}
                      className="rounded-xl border border-[#24211F]/15 bg-[#FAF7F0] px-4 py-2.5"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#24211F] px-5 py-2.5 font-sans text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Save Address
                  </button>
                </form>
              </div>
            )}

            {tab === 'wishlist' && (
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                    Saved Wishlist
                  </h2>
                  <Link
                    to="/wishlist"
                    className="font-sans text-xs font-semibold text-[#254D3D] hover:underline"
                  >
                    Open Full Wishlist →
                  </Link>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {savedBooks.map((b) =>
                    b ? (
                      <Link
                        key={b.id}
                        to={`/books/${b.slug}`}
                        className="rounded-2xl border border-[#24211F]/10 bg-[#FAF7F0]/60 p-4 hover:border-[#254D3D]"
                      >
                        <p className="font-serif text-base font-semibold text-[#24211F]">
                          {b.title}
                        </p>
                        <p className="font-sans text-xs text-[#24211F]/60">
                          {b.authorName} · ${b.price.toFixed(2)}
                        </p>
                      </Link>
                    ) : null
                  )}
                </div>
              </div>
            )}

            {tab === 'preferences' && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#24211F]">
                  Reading Preferences
                </h2>
                <p className="mt-1 font-sans text-xs text-[#24211F]/55">
                  Choose genres you love seeing on your Sunday Reading Letter.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {BOOK_CATEGORIES.map((genre) => {
                    const active = profile.favoriteGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        onClick={() => toggleGenrePref(genre)}
                        className={`rounded-full border px-4 py-2 font-sans text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#254D3D] bg-[#254D3D] text-white'
                            : 'border-[#24211F]/16 text-[#24211F]/75'
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>

                <label className="mt-8 flex cursor-pointer items-center gap-3 font-sans text-sm">
                  <input
                    type="checkbox"
                    checked={profile.newsletterOptIn}
                    onChange={(e) => updateProfile({ newsletterOptIn: e.target.checked })}
                    className="h-4 w-4 accent-[#254D3D]"
                  />
                  Receive weekly Sunday editorial letter (Demo preference)
                </label>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
