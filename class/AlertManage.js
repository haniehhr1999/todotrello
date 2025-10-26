import Swal from "sweetalert2";

export const ErrorAlert = (Title, Text) => {
  Swal.fire({
    title: Title,
    showClass: {
      popup: `
        animate__animated
        animate__fadeInDown
        animate__faster
      `,
    },
    text: Text,
    icon: "error",
    allowOutsideClick: true,
    confirmButtonColor: "#1B5A90",
    confirmButtonText: "تایید",
    customClass: {
      confirmButton: "custom-swal-confirm-button",
    },
    didOpen: () => {
      document.addEventListener("keydown", handleEnterKey);
    },
    willClose: () => {
      document.removeEventListener("keydown", handleEnterKey);
    },
  });

  function handleEnterKey(event) {
    if (event.key === "Enter") {
      Swal.clickConfirm();
    }
  }
};

export const SuccessAlert = (Title, Text) => {
  Swal.fire({
    title: Title,
    showClass: {
      popup: `
      animate__animated
      animate__fadeInDown
      animate__faster
      `,
    },
    text: Text,
    icon: "success",
    allowOutsideClick: true,
    confirmButtonColor: "#1B5A90",
    confirmButtonText: "تایید",
    customClass: {
      confirmButton: "custom-swal-confirm-button",
    },
    didOpen: () => {
      document.addEventListener("keydown", handleEnterKey);
    },
    willClose: () => {
      document.removeEventListener("keydown", handleEnterKey);
    },
  });

  function handleEnterKey(event) {
    if (event.key === "Enter") {
      Swal.clickConfirm();
    }
  }
};

export const WarningAlert = (Title, Text) => {
  Swal.fire({
    title: Title,
    showClass: {
      popup: `
        animate__animated
        animate__fadeInDown
        animate__faster
      `,
    },
    text: Text,
    icon: "warning",
    allowOutsideClick: true,
    confirmButtonColor: "#1B5A90",
    confirmButtonText: "تایید",
    customClass: {
      confirmButton: "custom-swal-confirm-button",
    },
    didOpen: () => {
      document.addEventListener("keydown", handleEnterKey);
    },
    willClose: () => {
      document.removeEventListener("keydown", handleEnterKey);
    },
  });

  function handleEnterKey(event) {
    if (event.key === "Enter") {
      Swal.clickConfirm();
    }
  }
};

export const QuestionAlert = async (Title, Text, confirmText, cancelText) => {
  const promise = await Swal.fire({
    title: Title,
    showClass: {
      popup: `
        animate__animated
        animate__fadeInDown
        animate__faster
      `,
    },
    text: Text,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3e8d3bff",
    cancelButtonColor: "rgba(221, 51, 51, 1)",
    confirmButtonText: confirmText ? confirmText : "بله",
    cancelButtonText: cancelText ? cancelText : "خیر",
    customClass: {
      cancelButton: "custom-swal-cancel-button",
      confirmButton: "custom-swal-confirm-button",
    },
  });
  return promise.isConfirmed;
};

export const TimerAlert = (options) => {
  const {
    title,
    html,
    timer,
    timerProgressBar,
    cancelButton,
    onBeforeOpen,
    willClose,
    onConfirm,
    onCancel,
  } = options;

  let timerInterval;
  let timerElement;

  Swal.fire({
    title,
    html,
    timer,
    timerProgressBar,
    showClass: {
      popup: `
        animate__animated
        animate__fadeInDown
        animate__faster
      `,
    },
    showCancelButton: cancelButton ? true : false,
    cancelButtonText: cancelButton ? cancelButton.text : "Cancel",
    cancelButtonColor: "#c2410c",
    customClass: {
      content: "custom-swal-content",
      actions: "custom-swal-actions",
      cancelButton: "custom-swal-cancel-button",
      confirmButton: "custom-swal-confirm-button",
    },
    didOpen: () => {
      if (onBeforeOpen) {
        onBeforeOpen();
      }

      if (timer) {
        timerElement = Swal.getPopup().querySelector("b");
        Swal.showLoading();
      }
    },
    onBeforeOpen: () => {
      if (onBeforeOpen) {
        onBeforeOpen();
      }

      if (cancelButton) {
        const cancelButtonElement = Swal.getCancelButton();
        cancelButtonElement.addEventListener("click", () => {
          clearInterval(timerInterval);
          if (onCancel) {
            onCancel();
          }
          Swal.close();
        });
      }
    },
    willClose: () => {
      clearInterval(timerInterval);
      if (willClose) {
        willClose();
      }
    },
  }).then((result) => {
    if (result.dismiss === Swal.DismissReason.timer && onConfirm) {
      onConfirm();
    }
  });
};
