
import React, { useEffect, useState } from "react";
import {
  Heart, BookHeart, Plus, Search, Trash2, Edit3,
  ImagePlus, X, Download, Star, CalendarDays,
  BookOpen, Save, Smile
} from "lucide-react";
import "./LittleDiary.css";
import {
  getEntries,
  saveEntry,
  deleteEntry,
  toggleFavourites
} from "./services/diaryApi";



const moods = [
  { name: "Loved", emoji: "🥰" },
  { name: "Happy", emoji: "😊" },
  { name: "Emotional", emoji: "🥺" },
  { name: "Sad", emoji: "😔" },
  { name: "Peaceful", emoji: "🌸" },
  { name: "Excited", emoji: "✨" }
];





export default function LittleDiary() {
  const [entries, setEntries] = useState([]);
  const [showEditor, setShowEditor] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [search, setSearch] = useState("");
  const [filterMood, setFilterMood] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


   const getDefaultMood = () =>
    filterMood === "All" ? "LOVED" : filterMood;

  const emptyForm = {
    title: "",
    content: "",
    mood: getDefaultMood(),
    favourite: false,
    photos: []
  };

  const [form, setForm] = useState(emptyForm);

  async function loadEntries() {
    console.log("entryies")
    try {
      setEntries(await getEntries());
    } catch {
      setError("Could not load diary entries. Please check browser storage.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  // function openNewEntry() {
  //   setSelectedEntry(null);
  //   setForm(emptyForm);
  //   setShowEditor(true);
  // }

  function editEntry(entry) {
    setSelectedEntry(entry);
    setForm({ ...entry });
    setShowEditor(true);
  }


  async function handleSave(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setError("Please enter a title and your thoughts.");
      return;
    }

    try {
      const entry = {
        ...form,
        id: selectedEntry?.id || null,
        date: selectedEntry?.date || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await saveEntry(entry);

      setShowEditor(false);
      setError("");

      await loadEntries();

    } catch (error) {
      console.error("Save diary error:", error);
      setError("Unable to save your memory. Please try again.");
    }
  }


  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this memory?")) {
      return;
    }

    try {
      await deleteEntry(id);
      await loadEntries();
    } catch {
      setError("Could not delete this entry.");
    }
  }


  async function toggleFavourite(entry) {
    console.log(entry);
    try {
      await toggleFavourites(entry.id);

      await loadEntries();

    } catch (error) {
      console.error("Favourite update error:", error);
      setError("Could not update favourite.");
    }
  }


  async function handlePhotos(e) {
    const files = Array.from(e.target.files || []);

    const photos = await Promise.all(
      files.map(file => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      }))
    );

    setForm(prev => ({
      ...prev,
      photos: [...prev.photos, ...photos]
    }));

    e.target.value = "";
  }



  function exportDiary() {
    const blob = new Blob(
      [JSON.stringify(entries, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "her-little-diary-backup.json";
    link.click();

    URL.revokeObjectURL(url);
  }

  async function importDiary(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = JSON.parse(await file.text());

      if (!Array.isArray(imported)) {
        throw new Error("Invalid backup");
      }

      const valid = imported.every(entry =>
        entry &&
        typeof entry.id === "string" &&
        typeof entry.title === "string" &&
        typeof entry.content === "string"
      );

      if (!valid) throw new Error("Invalid entries");

      if (!window.confirm("Import these entries? Existing entries with matching IDs will be replaced.")) {
        return;
      }

      for (const entry of imported) {
        await saveEntry(entry);
      }

      await loadEntries();
      setError("");
    } catch {
      setError("This backup file is invalid.");
    } finally {
      e.target.value = "";
    }
  }

  const filteredEntries = entries.filter(entry => {
    const matchesSearch =
      entry.title.toLowerCase().includes(search.toLowerCase()) ||
      entry.content.toLowerCase().includes(search.toLowerCase());

    const matchesMood =
      filterMood === "All" || entry.mood === filterMood;
    console.log(filterMood);

    return matchesSearch && matchesMood;
  });



  const formatDate = date =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const handleOpenNew = () => {
    setSelectedEntry(null);
    setForm({
      title: "",
      content: "",
      mood: getDefaultMood(),
      favourite: false,
      photos: [],
    });
    setShowEditor(true);
  };

  return (
    <section className="diarynote-section" id="little-diary">
      <div className="diary-container">

        <header className="diary-header">
          <div className="diary-icon">
            <BookHeart size={34} />
          </div>

          <p className="diary-subtitle">A LITTLE PLACE OF HER OWN</p>
          <h1> Little Diary <Heart className="heading-heart" fill="currentColor" /></h1>

          <p className="diary-description">
            Every thought, every feeling, every little memory...
            a beautiful story that belongs only to you.
          </p>
        </header>

        <div className="diary-toolbar">
          <div className="diary-search">
            <Search size={19} />
            <input
              placeholder="Search your memories..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <button className="diary-add-btn" onClick={handleOpenNew}>
            <Plus size={19} /> Write a memory
          </button>
        </div>

        <div className="diary-filters">
          <button
            className={filterMood === "All" ? "active" : ""}
            onClick={() => setFilterMood("All")}
          >
            All memories
          </button>

          {moods.map(mood => (
            <button
              key={mood.name}
              className={filterMood === mood.name ? "active" : ""}
              onClick={() => setFilterMood(mood.name)}
            >
              {mood.emoji} {mood.name}
            </button>
          ))}
        </div>

        <div className="diary-stats">
          <div>
            <BookOpen />
            <strong>{entries.length}</strong>
            <span>Memories saved</span>
          </div>

          <div>
            <Heart />
            <strong>{entries.filter(e => e.favourite).length}</strong>
            <span>Favourite moments</span>
          </div>

          <div>
            <CalendarDays />
            <strong>
              {entries.length
                ? formatDate(entries[entries.length - 1].date)
                : "Your first day"}
            </strong>
            <span>First memory</span>
          </div>
        </div>

        {error && (
          <div className="diary-error" role="alert">
            {error}
            <button onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        <div className="diary-list">
          {loading ? (
            <p className="diary-empty">Opening your diary...</p>
          ) : filteredEntries.length === 0 ? (
            <div className="diary-empty">
              <div className="empty-book">📖</div>
              <h2>Your story starts here...</h2>
              <p>
                This diary is waiting for your first memory.
                Write anything that your heart wants to remember.
              </p>
              <button onClick={handleOpenNew}>Write your first memory ♡</button>
            </div>
          ) : (
            filteredEntries.map(entry => (
              <article className="diary-entry" key={entry.id}>
                <div className="entry-top">
                  <span className="entry-mood">
                    {moods.find(m => m.name === entry.mood)?.emoji || "💗"}
                    {" "}{entry.mood}
                  </span>

                  <span className="entry-date">
                    {formatDate(entry.date)}
                  </span>
                </div>

                <h2>{entry.title}</h2>
                <p className="entry-content">{entry.content}</p>

                {entry.photos?.length > 0 && (
                  <div className="entry-photos">
                    {entry.photos.map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`Memory ${index + 1}`}
                      />
                    ))}
                  </div>
                )}

                <div className="entry-actions">
                  <button onClick={() => toggleFavourite(entry)}>
                    <Star
                      size={17}
                      fill={entry.favourite ? "#D69A48" : "none"}
                      color={entry.favourite ? "#D69A48" : "currentColor"}
                    />
                    {entry.favourite ? "Favourite" : "Save favourite"}
                  </button>

                  <button onClick={() => editEntry(entry)}>
                    <Edit3 size={16} /> Edit
                  </button>

                  <button
                    className="delete-entry"
                    onClick={() => handleDelete(entry.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="diary-backup">
          <div>
            <Heart size={20} />
            <div>
              <strong>Keep your memories safe</strong>
              <p>Download a backup so your memories aren't lost.</p>
            </div>
          </div>

          <button onClick={exportDiary}>
            <Download size={17} /> Export backup
          </button>

          <label className="diary-import">
            Import backup
            <input
              type="file"
              accept=".json,application/json"
              onChange={importDiary}
              hidden
            />
          </label>
        </div>

      </div>

      {showEditor && (
        <div className="diary-modal-overlay">
          <form className="diary-modal" onSubmit={handleSave}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowEditor(false)}
            >
              <X />
            </button>

            <p className="modal-subtitle">A MOMENT TO REMEMBER</p>
            <h2>{selectedEntry ? "Edit your memory" : "Dear Diary..."}</h2>

            <label>Give this memory a title</label>
            <input
              className="modal-input"
              placeholder="A beautiful day..."
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
              maxLength={120}
              required
            />

            <label>How are you feeling?</label>
            <div className="mood-selector">
              {console.log(form.mood)}
              {moods.map(mood => (
                <button
                  type="button"
                  key={mood.name}
                  className={form.mood === mood.name ? "selected" : ""}
                  onClick={() =>
                    setForm({ ...form, mood: mood.name })
                  }
                >
                  {mood.emoji}
                  <span>{mood.name}</span>
                </button>
              ))}
            </div>

            <label>Your thoughts...</label>
            <textarea
              className="modal-textarea"
              placeholder="Dear Diary, today I want to tell you..."
              value={form.content}
              onChange={e =>
                setForm({ ...form, content: e.target.value })
              }
              rows={8}
              required
            />

            <label className="photo-upload">
              <ImagePlus size={19} />
              Add photos to this memory
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotos}
                hidden
              />
            </label>

            {form.photos.length > 0 && (
              <div className="editor-photos">
                {form.photos.map((photo, index) => (
                  <div key={index}>
                    <img src={photo} alt="Selected memory" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          photos: form.photos.filter((_, i) => i !== index)
                        })
                      }
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button type="submit" className="modal-save">
              <Save size={18} />
              Save this memory ♡
            </button>
          </form>
        </div>
      )}

      <footer className="diary-footer">
        <p>Made with love, for all the beautiful thoughts you carry.</p>
        <Heart size={17} fill="currentColor" />
      </footer>
    </section>
  );
}
