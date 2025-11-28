/**
 * سياسة التحقق من ملكية الرسالة
 * @param currentUserId معرف المستخدم الحالي (من التوكن)
 * @param messageOwnerId معرف صاحب الرسالة (من قاعدة البيانات)
 */
export const canDeleteMessage = (currentUserId: string, messageOwnerId: string): boolean => {
    return currentUserId === messageOwnerId;
};