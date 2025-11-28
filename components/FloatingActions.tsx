import React, { useState } from 'react';
import { Gift, Share2, PenTool, X, GripHorizontal, Heart, Copy, Check } from 'lucide-react';

const FloatingActions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState<'gift' | 'wishes' | null>(null);

  // Gift Modal State
  const [qrTab, setQrTab] = useState<'groom' | 'bride'>('groom');
  
  // Wishes Modal State
  const [wishes, setWishes] = useState({ name: '', message: '' });
  const [wishesSent, setWishesSent] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Khoa & Linh Wedding',
          text: 'Mời bạn đến dự đám cưới của chúng mình!',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
      alert('Link đã được copy vào clipboard!');
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const submitWishes = (e: React.FormEvent) => {
    e.preventDefault();
    setWishesSent(true);
    setTimeout(() => {
        setModalType(null);
        setWishesSent(false);
        setWishes({ name: '', message: '' });
    }, 2000);
  };

  return (
    <>
      {/* Floating Action Button Group - Bottom Right */}
      <div className="absolute bottom-6 right-6 z-40 flex items-center flex-row-reverse pointer-events-none gap-3">
        
        {/* Main Toggle Button */}
        <button 
            onClick={toggleOpen}
            className={`pointer-events-auto w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 transform ${isOpen ? 'bg-wedding-900 rotate-90 scale-90' : 'bg-gradient-to-tr from-wedding-600 to-wedding-400 hover:scale-105'}`}
        >
            {isOpen ? <X size={24} /> : <GripHorizontal size={28} />}
        </button>

        {/* Sub Buttons - Expanding Horizontally to the LEFT */}
        <div className={`flex items-center space-x-3 space-x-reverse transition-all duration-500 ease-out ${isOpen ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-10 pointer-events-none'}`}>
            
            <button 
                onClick={() => setModalType('gift')}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-wedding-600 hover:text-wedding-800 hover:bg-wedding-50 border border-wedding-100 transition-transform hover:-translate-y-1"
                aria-label="Mừng cưới"
            >
                <Gift size={20} />
            </button>

            <button 
                onClick={handleShare}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-wedding-600 hover:text-wedding-800 hover:bg-wedding-50 border border-wedding-100 transition-transform hover:-translate-y-1"
                aria-label="Chia sẻ"
            >
                <Share2 size={20} />
            </button>

            <button 
                onClick={() => setModalType('wishes')}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-wedding-600 hover:text-wedding-800 hover:bg-wedding-50 border border-wedding-100 transition-transform hover:-translate-y-1"
                aria-label="Gửi lời chúc"
            >
                <PenTool size={20} />
            </button>
        </div>
      </div>

      {/* Modals Overlay */}
      {modalType && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
            
            {/* Gift Modal */}
            {modalType === 'gift' && (
                <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl relative border-t-4 border-wedding-500">
                    <button onClick={() => setModalType(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800">
                        <X size={24} />
                    </button>
                    <h3 className="text-center font-serif text-2xl text-wedding-800 mb-6">Hộp Mừng Cưới</h3>
                    
                    {/* Tabs */}
                    <div className="flex rounded-lg bg-wedding-50 p-1 mb-6">
                        <button 
                            onClick={() => setQrTab('groom')}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${qrTab === 'groom' ? 'bg-white shadow text-wedding-800' : 'text-wedding-400'}`}
                        >
                            Nhà Trai
                        </button>
                        <button 
                            onClick={() => setQrTab('bride')}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${qrTab === 'bride' ? 'bg-white shadow text-wedding-800' : 'text-wedding-400'}`}
                        >
                            Nhà Gái
                        </button>
                    </div>

                    <div className="text-center">
                        <div className="bg-white w-48 h-48 mx-auto rounded-lg flex items-center justify-center mb-4 border-2 border-dashed border-wedding-300 p-2">
                             {/* Placeholder QR Code */}
                             <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ExampleBankTransfer-${qrTab}`} 
                                alt="QR Code" 
                                className="w-full h-full"
                            />
                        </div>
                        <p className="font-bold text-wedding-800 text-lg mb-1">
                            {qrTab === 'groom' ? 'Nguyễn Văn Khoa' : 'Trần Thị Linh'}
                        </p>
                        <p className="text-sm text-gray-500 mb-4">
                            1900 1234 5678 • Vietcombank
                        </p>
                        <button className="flex items-center justify-center space-x-2 w-full py-2 border border-wedding-200 rounded hover:bg-wedding-50 text-wedding-600 text-sm">
                            <Copy size={14} />
                            <span>Sao chép số tài khoản</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Wishes Modal */}
            {modalType === 'wishes' && (
                <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl relative border-t-4 border-wedding-500">
                    <button onClick={() => setModalType(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800">
                        <X size={24} />
                    </button>
                    
                    {wishesSent ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                                <Check size={32} />
                            </div>
                            <h3 className="font-serif text-xl text-wedding-800">Cảm ơn bạn!</h3>
                            <p className="text-gray-500 text-sm mt-2">Lời chúc của bạn đã được gửi đi.</p>
                        </div>
                    ) : (
                        <>
                            <h3 className="text-center font-serif text-2xl text-wedding-800 mb-6 flex items-center justify-center gap-2">
                                <Heart className="text-red-400 fill-current" size={20} />
                                Gửi Lời Chúc
                            </h3>
                            <form onSubmit={submitWishes} className="space-y-4">
                                <input 
                                    type="text" 
                                    placeholder="Tên của bạn"
                                    required
                                    className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded focus:outline-none focus:border-wedding-400"
                                    value={wishes.name}
                                    onChange={e => setWishes({...wishes, name: e.target.value})}
                                />
                                <textarea 
                                    placeholder="Lời chúc thân thương..."
                                    required
                                    className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded h-24 resize-none focus:outline-none focus:border-wedding-400"
                                    value={wishes.message}
                                    onChange={e => setWishes({...wishes, message: e.target.value})}
                                ></textarea>
                                <button type="submit" className="w-full bg-wedding-800 text-white py-3 rounded font-serif hover:bg-wedding-900 transition-colors">
                                    Gửi Lời Chúc
                                </button>
                            </form>
                        </>
                    )}
                </div>
            )}
        </div>
      )}
    </>
  );
};

export default FloatingActions;