package main

import (
	"html/template"
	"log"
	"net/http"
)

// шаблоны будем хранить в папке backend/templates
var tmpl = template.Must(template.ParseFiles("backend/templates/index.html"))

func main() {
	mux := http.NewServeMux()

	// отдаем статику (CSS, JS, картинки) из backend/static
	fileServer := http.FileServer(http.Dir("backend/static"))
	mux.Handle("/static/", http.StripPrefix("/static/", fileServer))

	// корневая страница
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if err := tmpl.Execute(w, nil); err != nil {
			http.Error(w, "Ошибка рендеринга страницы", http.StatusInternalServerError)
			return
		}
	})

	log.Println("Сервер запущен на http://localhost:8080")
	if err := http.ListenAndServe(":8080", mux); err != nil {
		log.Fatal(err)
	}
}


